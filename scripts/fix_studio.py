prefix = open('C:/Users/abhis/AppData/Local/Temp/studio_rest.txt', encoding='utf-8').read()
rest = r"""
    if (x0 < 0 || y0 < 0 || x0 >= width || y0 >= height) return;
    const ci = (y0 * width + x0) * 4;
    const cr = composite.data[ci], cg = composite.data[ci+1], cb = composite.data[ci+2], ca = composite.data[ci+3];
    const isDark = (r,g,b,a) => a > 60 && (r+g+b)/3 < 90;
    if (isDark(cr,cg,cb,ca)) return;

    const fill = hexToRgba(color);
    const pr = paintData.data[ci], pg = paintData.data[ci+1], pb = paintData.data[ci+2], pa = paintData.data[ci+3];
    if (Math.abs(pr-fill[0])<10 && Math.abs(pg-fill[1])<10 && Math.abs(pb-fill[2])<10 && Math.abs(pa-fill[3])<10) return;

    const target = [cr,cg,cb,ca];
    const tol = 40;
    const visited = new Uint8Array(width * height);
    const stack = [x0, y0];
    const matches = (i) => {
      const r = composite.data[i], g = composite.data[i+1], b = composite.data[i+2], a = composite.data[i+3];
      if (isDark(r,g,b,a)) return false;
      return Math.abs(r-target[0])<=tol && Math.abs(g-target[1])<=tol && Math.abs(b-target[2])<=tol && Math.abs(a-target[3])<=tol;
    };

    while (stack.length) {
      const y = stack.pop();
      const x = stack.pop();
      let lx = x;
      let li = (y * width + x) * 4;
      while (lx >= 0 && !visited[y*width+lx] && matches(li)) { lx--; li -= 4; }
      lx++; li += 4;
      let spanAbove = false, spanBelow = false;
      while (lx < width && !visited[y*width+lx] && matches(li)) {
        const vi = y*width+lx;
        visited[vi] = 1;
        paintData.data[li] = fill[0];
        paintData.data[li+1] = fill[1];
        paintData.data[li+2] = fill[2];
        paintData.data[li+3] = fill[3];
        composite.data[li] = fill[0];
        composite.data[li+1] = fill[1];
        composite.data[li+2] = fill[2];
        composite.data[li+3] = fill[3];
        if (y > 0) {
          const up = vi - width;
          if (!visited[up] && matches(li - width*4)) { if (!spanAbove) { stack.push(lx, y-1); spanAbove = true; } } else spanAbove = false;
        }
        if (y < height - 1) {
          const down = vi + width;
          if (!visited[down] && matches(li + width*4)) { if (!spanBelow) { stack.push(lx, y+1); spanBelow = true; } } else spanBelow = false;
        }
        lx++; li += 4;
      }
    }
    pctx.putImageData(paintData, 0, 0);
    pushHistory();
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
      const dataUrl = exportMerged().toDataURL('image/png');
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
            <p className="tool-label">Colours</p>
            <div className="palette">
              {PALETTE.map(p => (
                <button
                  key={p.color}
                  className={`swatch ${color === p.color && tool !== 'eraser' ? 'active' : ''}`}
                  style={{ backgroundColor: p.color }}
                  onClick={() => { setColor(p.color); if (tool === 'eraser') setTool('brush'); }}
                  title={p.name}
                  aria-label={p.name}
                />
              ))}
            </div>
            <div className="custom-color-row">
              <label className="custom-color-label">
                <span className="custom-color-swatch" style={{ backgroundColor: color }}></span>
                <span>Custom colour</span>
                <input type="color" value={color} onChange={(e) => { setColor(e.target.value); if (tool === 'eraser') setTool('brush'); }} className="custom-color-input" />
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
              <button className="action-btn" onClick={undo} disabled={!canUndo}>↩ Undo</button>
              <button className="action-btn" onClick={redo} disabled={!canRedo}>↪ Redo</button>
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
                  className="outline-canvas"
                  onMouseDown={handlePointerDown}
                  onMouseMove={handlePointerMove}
                  onMouseUp={handlePointerUp}
                  onMouseLeave={handlePointerUp}
                  onTouchStart={handlePointerDown}
                  onTouchMove={handlePointerMove}
                  onTouchEnd={handlePointerUp}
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
"""
open('src/pages/StudioPage.jsx', 'w', encoding='utf-8').write(prefix + rest)
print('ok')
