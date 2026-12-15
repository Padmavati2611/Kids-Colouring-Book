import { useRef, useEffect, useState, useCallback } from 'react';
import './StudioPage.css';
import { hexToRgba, floodFillPaint, buildBoundaryMask } from '../colouring/floodFill.js';
import { saveArtwork, loadArtwork } from '../hooks/useIndexedDB.js';

const PALETTE = [
  { name: 'Sunshine Yellow', color: '#FFD93D' },
  { name: 'Coral Pink', color: '#FF6B81' },
  { name: 'Sky Blue', color: '#4D96FF' },
  { name: 'Turquoise', color: '#38D9C5' },
  { name: 'Purple', color: '#9B72CF' },
  { name: 'Orange', color: '#FF9F43' },
  { name: 'Fresh Green', color: '#6BCB77' },
  { name: 'Red', color: '#EF5350' },
  { name: 'Brown', color: '#8D6E63' },
  { name: 'White', color: '#FFFFFF' },
  { name: 'Peach', color: '#FFCCBC' },
  { name: 'Leaf Green', color: '#81C784' },
  { name: 'Deep Blue', color: '#3F51B5' },
  { name: 'Lavender', color: '#D1C4E9' },
  { name: 'Black', color: '#2C2C2C' },
];

const CANVAS_SIZE = 1000;
const MAX_HISTORY = 20;

// Make near-white pixels transparent so the paint layer shows through.
// Keeps dark/anti-aliased outline pixels with alpha proportional to ink strength.
function makeOutlineTransparent(ctx, w, h) {
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2], a = d[i + 3];
    if (a === 0) continue;
    const lum = (r + g + b) / 3;
    const ink = 255 - lum;
    if (ink < 8) {
      d[i] = 255; d[i + 1] = 255; d[i + 2] = 255; d[i + 3] = 0;
    } else {
      const alpha = Math.min(255, Math.round(ink * 1.7));
      const dark = Math.max(10, Math.round(50 - ink * 0.12));
      d[i] = dark;
      d[i + 1] = dark;
      d[i + 2] = dark;
      d[i + 3] = alpha;
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

export default function StudioPage({ item, index, total, all, onNavigate, onComplete, isFavorite, onToggleFavorite }) {
  const paintRef = useRef(null);
  const outlineRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const outlineImgRef = useRef(null);
  const outlineDataRef = useRef(null);
  const boundaryMaskRef = useRef(null);

  const [tool, setTool] = useState('fill'); // 'fill' | 'brush' | 'eraser'
  const [color, setColor] = useState('#FF6B81');
  const [brushSize, setBrushSize] = useState(18);
  const [showRef, setShowRef] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [toast, setToast] = useState(null);
  const [saveState, setSaveState] = useState('idle'); // idle | saving | saved | error
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(null), 2600);
  };

  const syncHistoryState = () => {
    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(historyIndexRef.current < historyRef.current.length - 1);
  };

  const pushHistory = useCallback(() => {
    const canvas = paintRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const snap = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    // trim redo branch
    historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
    historyRef.current.push(snap);
    if (historyRef.current.length > MAX_HISTORY) {
      historyRef.current.shift();
    } else {
      historyIndexRef.current++;
    }
    syncHistoryState();
  }, []);

  const restoreHistory = useCallback((idx) => {
    const canvas = paintRef.current;
    if (!canvas) return;
    const snap = historyRef.current[idx];
    if (!snap) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.putImageData(snap, 0, 0);
    historyIndexRef.current = idx;
    syncHistoryState();
  }, []);

  const undo = () => { if (historyIndexRef.current > 0) restoreHistory(historyIndexRef.current - 1); };
  const redo = () => { if (historyIndexRef.current < historyRef.current.length - 1) restoreHistory(historyIndexRef.current + 1); };

  // (outline preprocessing moved to module-scope makeOutlineTransparent)

  // Load outline and saved artwork
  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    historyRef.current = [];
    historyIndexRef.current = -1;
    outlineDataRef.current = null;
    boundaryMaskRef.current = null;
    syncHistoryState();

    const outlineCanvas = outlineRef.current;
    const paintCanvas = paintRef.current;
    const octx = outlineCanvas.getContext('2d', { willReadFrequently: true });
    const pctx = paintCanvas.getContext('2d', { willReadFrequently: true });

    octx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    pctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    // fill paint layer with white
    pctx.fillStyle = '#FFFFFF';
    pctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      if (cancelled) return;
      outlineImgRef.current = img;
      octx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      octx.drawImage(img, 0, 0, CANVAS_SIZE, CANVAS_SIZE);
      // Remove white background from outline so paint layer is visible underneath.
      makeOutlineTransparent(octx, CANVAS_SIZE, CANVAS_SIZE);
      // Cache outline pixels + boundary mask once per image for fast fills.
      const odata = octx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      outlineDataRef.current = odata;
      boundaryMaskRef.current = buildBoundaryMask(odata.data, CANVAS_SIZE, CANVAS_SIZE);
      // try load saved
      try {
        const saved = await loadArtwork(item.id);
        if (cancelled) return;
        if (saved) {
          const savedImg = new Image();
          savedImg.onload = () => {
            if (cancelled) return;
            pctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
            pctx.fillStyle = '#FFFFFF';
            pctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
            pctx.drawImage(savedImg, 0, 0, CANVAS_SIZE, CANVAS_SIZE);
            historyRef.current = [];
            historyIndexRef.current = -1;
            pushHistory();
            setIsLoading(false);
          };
          savedImg.onerror = () => {
            if (cancelled) return;
            pushHistory();
            setIsLoading(false);
          };
          savedImg.src = saved;
          return;
        }
      } catch {
        // ignore load error, start fresh
      }
      if (cancelled) return;
      pushHistory();
      setIsLoading(false);
    };
    img.onerror = () => {
      if (cancelled) return;
      setIsLoading(false);
      showToast('Could not load this picture. Please try another page.', 'error');
    };
    img.src = item.file;

    return () => { cancelled = true; };
  }, [item.id, item.file, pushHistory]);

  const getPoint = (e) => {
    const canvas = outlineRef.current;
    const rect = canvas.getBoundingClientRect();
    // Map from displayed (CSS) coordinates to actual canvas pixel coordinates.
    // getBoundingClientRect accounts for CSS transforms (zoom) and layout size.
    const scaleX = CANVAS_SIZE / rect.width;
    const scaleY = CANVAS_SIZE / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    return {
      x: Math.max(0, Math.min(CANVAS_SIZE - 1, x)),
      y: Math.max(0, Math.min(CANVAS_SIZE - 1, y)),
    };
  };

  const drawLine = (from, to) => {
    const ctx = paintRef.current.getContext('2d');
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  };

  const handlePointerDown = (e) => {
    if (isLoading) return;
    e.preventDefault();
    try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch {}
    const pt = getPoint(e);
    if (tool === 'fill') {
      doFill(pt);
      return;
    }
    isDrawingRef.current = true;
    lastPointRef.current = pt;
    drawLine(pt, { x: pt.x + 0.01, y: pt.y + 0.01 });
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const pt = getPoint(e);
    const last = lastPointRef.current;
    if (!last) { lastPointRef.current = pt; return; }
    drawLine(last, pt);
    lastPointRef.current = pt;
  };

  const finishDrawing = (e) => {
    if (!isDrawingRef.current) return;
    if (e) e.preventDefault();
    isDrawingRef.current = false;
    lastPointRef.current = null;
    pushHistory();
  };

  const doFill = (pt) => {
    const pCanvas = paintRef.current;
    const oCanvas = outlineRef.current;
    const pctx = pCanvas.getContext('2d', { willReadFrequently: true });
    const octx = oCanvas.getContext('2d', { willReadFrequently: true });

    const width = CANVAS_SIZE;
    const height = CANVAS_SIZE;
    // Use a small neighborhood around the click to handle tiny/touch targets.
    const candidates = [
      [0, 0], [1, 0], [-1, 0], [0, 1], [0, -1],
      [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 0], [-2, 0], [0, 2], [0, -2],
    ];

    const outlineData = outlineDataRef.current || octx.getImageData(0, 0, width, height);
    if (!outlineDataRef.current) {
      outlineDataRef.current = outlineData;
      boundaryMaskRef.current = buildBoundaryMask(outlineData.data, width, height);
    }
    const paintData = pctx.getImageData(0, 0, width, height);
    const fill = hexToRgba(color);

    let lastResult = null;
    for (const [dx, dy] of candidates) {
      const x0 = Math.floor(pt.x + dx);
      const y0 = Math.floor(pt.y + dy);
      if (x0 < 0 || y0 < 0 || x0 >= width || y0 >= height) continue;
      // Work on a fresh copy for each attempt so failed/blocked attempts don't dirty.
      const attempt = new ImageData(new Uint8ClampedArray(paintData.data), width, height);
      const result = floodFillPaint(attempt, outlineData, x0, y0, fill, 32, boundaryMaskRef.current);
      lastResult = result;
      if (result?.changed) {
        pctx.putImageData(attempt, 0, 0);
        pushHistory();
        return;
      }
      if (result?.reason === 'too-large') break;
    }
    if (lastResult?.reason === 'too-large') {
      showToast('That area is too open to fill safely. Try a smaller closed area.', 'error');
    } else if (lastResult?.reason === 'boundary') {
      // quiet: likely tapped right on an outline; user can tap inside the area
    }
  };

  const handleClear = () => {
    if (!window.confirm('Clear this page? Your current colouring will be erased (you can still undo right after).')) return;
    const pctx = paintRef.current.getContext('2d');
    pctx.fillStyle = '#FFFFFF';
    pctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    pushHistory();
  };

  const exportMerged = () => {
    const out = document.createElement('canvas');
    out.width = CANVAS_SIZE;
    out.height = CANVAS_SIZE;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.drawImage(paintRef.current, 0, 0);
    ctx.drawImage(outlineRef.current, 0, 0);
    return out;
  };

  const handleSave = async () => {
    setSaveState('saving');
    try {
      // Save only the paint layer so restoration doesn't bake outlines into paint.
      const dataUrl = paintRef.current.toDataURL('image/png');
      await saveArtwork(item.id, dataUrl);
      onComplete(item.id);
      setSaveState('saved');
      showToast('Artwork saved on this device!', 'success');
      setTimeout(() => setSaveState('idle'), 2000);
    } catch (e) {
      setSaveState('error');
      showToast('Could not save. Please try again.', 'error');
    }
  };

  const handleDownload = () => {
    try {
      const out = exportMerged();
      const a = document.createElement('a');
      a.download = `my-little-coloring-world-${item.id}.png`;
      a.href = out.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onComplete(item.id);
      showToast('Downloaded!', 'success');
    } catch (e) {
      showToast('Download failed. Please try again.', 'error');
    }
  };

  const handlePrint = () => {
    const out = exportMerged();
    const url = out.toDataURL('image/png');
    const win = window.open('', '_blank');
    if (!win) { showToast('Pop-up blocked. Please allow pop-ups to print.', 'error'); return; }
    win.document.write(`<!DOCTYPE html><html><head><title>${item.name} - My Little Coloring World</title>
      <style>@page{size:A4 portrait;margin:12mm;}body{margin:0;display:flex;flex-direction:column;align-items:center;font-family:Georgia,serif;color:#555;}
      .brand{font-size:12px;color:#999;margin-bottom:8mm;letter-spacing:0.5px;}
      img{max-width:100%;max-height:240mm;object-fit:contain;}
      .name{margin-top:6mm;font-size:14px;font-weight:bold;color:#555;}
      </style></head><body>
      <div class="brand">My Little Coloring World</div>
      <img src="${url}" />
      <div class="name">${item.name}</div>
      <script>window.onload=()=>{setTimeout(()=>window.print(),300);};</script>
      </body></html>`);
    win.document.close();
  };

  const goPrev = () => { if (index > 0) onNavigate(`/studio/${all[index - 1].id}`); };
  const goNext = () => { if (index < all.length - 1) onNavigate(`/studio/${all[index + 1].id}`); };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!item) {
    return (
      <div className="studio-empty">
        <div className="empty-icon">🎨</div>
        <h2>Page not found</h2>
        <p>We couldn't find that colouring page.</p>
        <button className="btn-primary" onClick={() => onNavigate('/gallery')}>Back to Gallery</button>
      </div>
    );
  }

  return (
    <div className="studio">
      <div className="studio-topbar">
        <div className="studio-topbar-left">
          <button className="topbar-btn" onClick={() => onNavigate('/gallery')}>← All Pages</button>
          <div className="studio-title-wrap">
            <span className="studio-page-num">Page {item.number} of {total}</span>
            <h1 className="studio-title">{item.name}</h1>
          </div>
        </div>
        <div className="studio-topbar-right">
          <button className={`topbar-btn fav ${isFavorite ? 'active' : ''}`} onClick={() => onToggleFavorite(item.id)} title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}>
            {isFavorite ? '♥ Favourite' : '♡ Favourite'}
          </button>
          <button className="topbar-btn" onClick={goPrev} disabled={index === 0}>← Prev</button>
          <button className="topbar-btn" onClick={goNext} disabled={index >= total - 1}>Next →</button>
        </div>
      </div>

      <div className="studio-body">
        <aside className="studio-tools">
          <div className="tool-group">
            <p className="tool-label">Tool</p>
            <div className="tool-buttons">
              <button className={`tool-btn ${tool === 'fill' ? 'active' : ''}`} onClick={() => setTool('fill')}>
                <span className="tool-icon">🪣</span><span>Fill</span>
              </button>
              <button className={`tool-btn ${tool === 'brush' ? 'active' : ''}`} onClick={() => setTool('brush')}>
                <span className="tool-icon">🖌️</span><span>Brush</span>
              </button>
              <button className={`tool-btn ${tool === 'eraser' ? 'active' : ''}`} onClick={() => setTool('eraser')}>
                <span className="tool-icon">🧽</span><span>Eraser</span>
              </button>
            </div>
          </div>

          <div className="tool-group">
            <p className="tool-label">Colours <span className="tool-value selected-color-name">{PALETTE.find(p => p.color.toLowerCase() === color.toLowerCase())?.name || 'Custom'}</span></p>
            <div className="palette">
              {PALETTE.map(p => (
                <button
                  key={p.color}
                  className={`swatch ${color.toLowerCase() === p.color.toLowerCase() && tool !== 'eraser' ? 'active' : ''}`}
                  style={{ backgroundColor: p.color }}
                  onClick={() => { setColor(p.color); if (tool === 'eraser') setTool('fill'); }}
                  title={p.name}
                  aria-label={p.name}
                  aria-pressed={color.toLowerCase() === p.color.toLowerCase()}
                />
              ))}
            </div>
            <div className="custom-color-row">
              <label className="custom-color-label">
                <span className="custom-color-swatch" style={{ backgroundColor: color }}></span>
                <span>Custom colour</span>
                <input type="color" value={color} onChange={(e) => { setColor(e.target.value); if (tool === 'eraser') setTool('fill'); }} className="custom-color-input" />
              </label>
            </div>
          </div>

          <div className="tool-group">
            <p className="tool-label">Brush size <span className="tool-value">{brushSize}px</span></p>
            <input type="range" min="4" max="48" value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))} className="size-slider" />
            <div className="size-preview-wrap">
              <div className="size-preview" style={{ width: brushSize, height: brushSize, backgroundColor: tool === 'eraser' ? '#E0D6E6' : color }}></div>
            </div>
          </div>

          <div className="tool-group">
            <p className="tool-label">Actions</p>
            <div className="action-grid">
              <button className="action-btn" onClick={undo} disabled={!canUndo} title="Undo (Ctrl+Z)">↩ Undo</button>
              <button className="action-btn" onClick={redo} disabled={!canRedo} title="Redo (Ctrl+Y)">↪ Redo</button>
              <button className="action-btn" onClick={handleClear}>🗑 Clear</button>
              <button className="action-btn" onClick={() => setShowRef(v => !v)}>{showRef ? '🙈 Hide Ref' : '🖼️ Show Ref'}</button>
            </div>
          </div>

          <div className="tool-group tool-group-save">
            <button className="btn-primary save-btn" onClick={handleSave} disabled={saveState === 'saving'}>
              {saveState === 'saving' ? 'Saving...' : saveState === 'saved' ? '✓ Saved!' : '💾 Save Artwork'}
            </button>
            <div className="secondary-actions">
              <button className="action-btn wide" onClick={handleDownload}>⬇ Download PNG</button>
              <button className="action-btn wide" onClick={handlePrint}>🖨 Print</button>
            </div>
          </div>
        </aside>

        <div className="studio-canvas-area">
          <div className="canvas-toolbar">
            <div className="canvas-hint">
              {tool === 'fill' && <span>🪣 Tap an area to fill it with colour</span>}
              {tool === 'brush' && <span>🖌️ Draw freely with your {brushSize}px brush</span>}
              {tool === 'eraser' && <span>🧽 Erase your brush strokes (outlines stay safe)</span>}
            </div>
            <div className="zoom-controls">
              <button className="zoom-btn" onClick={() => setZoom(z => Math.max(0.5, +(z - 0.1).toFixed(2)))}>−</button>
              <span className="zoom-label">{Math.round(zoom * 100)}%</span>
              <button className="zoom-btn" onClick={() => setZoom(z => Math.min(2, +(z + 0.1).toFixed(2)))}>+</button>
              <button className="zoom-btn reset" onClick={() => setZoom(1)}>Reset</button>
            </div>
          </div>

          <div className="canvas-workspace" ref={containerRef}>
            {showRef && (
              <div className="reference-panel">
                <p className="ref-label">Reference</p>
                <div className="ref-img-wrap">
                  <img src={item.reference} alt={`${item.name} coloured reference`} />
                </div>
                <p className="ref-note">Use this for ideas — or pick your own colours!</p>
              </div>
            )}
            <div className="canvas-frame-wrap">
              <div className="canvas-frame" style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}>
                <canvas
                  ref={paintRef}
                  width={CANVAS_SIZE}
                  height={CANVAS_SIZE}
                  className="paint-canvas"
                />
                <canvas
                  ref={outlineRef}
                  width={CANVAS_SIZE}
                  height={CANVAS_SIZE}
                  className={`outline-canvas tool-${tool}`}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={finishDrawing}
                  onPointerLeave={finishDrawing}
                  onPointerCancel={finishDrawing}
                  onContextMenu={(e) => e.preventDefault()}
                />
                {isLoading && <div className="canvas-loading">Loading picture...</div>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}
    </div>
  );
}
