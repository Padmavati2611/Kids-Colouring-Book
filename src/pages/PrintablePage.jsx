import { useState, useMemo } from 'react';
import { ILLUSTRATIONS, TOTAL } from '../data/illustrations.js';
import { CATEGORIES } from '../data/categories.js';
import './PrintablePage.css';

export default function PrintablePage({ onNavigate }) {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(() => new Set());
  const [paperNote, setPaperNote] = useState(null);

  const list = useMemo(() => category === 'all' ? ILLUSTRATIONS : ILLUSTRATIONS.filter(i => i.category === category), [category]);

  const toggle = (id) => {
    setSelected(prev => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
  };
  const selectAll = () => setSelected(new Set(list.map(i => i.id)));
  const clearAll = () => setSelected(new Set());

  const downloadOne = (item) => {
    const a = document.createElement('a');
    a.href = item.file;
    a.download = `my-little-coloring-world-${item.id}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const printItems = async (items) => {
    if (!items.length) return;
    setPaperNote('Preparing your printable pages...');
    // build a print window with all images
    const win = window.open('', '_blank');
    if (!win) { setPaperNote('Pop-up blocked. Please allow pop-ups to print.'); return; }
    const pagesHtml = items.map((item, idx) => `
      <div class="page">
        <div class="page-top">
          <span class="brand">My Little Coloring World</span>
          <span class="page-num">Page ${item.number} of ${TOTAL}</span>
        </div>
        <div class="art-wrap">
          <img src="${window.location.origin}${item.file}" alt="${item.name}" />
        </div>
        <div class="page-bottom">
          <span class="name">${item.name}</span>
          <span class="cat">${item.categoryName}</span>
        </div>
      </div>
    `).join('');
    win.document.write(`<!DOCTYPE html><html><head><title>My Little Coloring World - Printable Pages</title>
      <style>
        @page { size: A4 portrait; margin: 12mm; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Georgia', serif; color: #333; background: #fff; }
        .page { width: 100%; min-height: 257mm; page-break-after: always; display: flex; flex-direction: column; padding: 6mm 4mm; }
        .page:last-child { page-break-after: auto; }
        .page-top { display: flex; justify-content: space-between; font-size: 11px; color: #888; padding-bottom: 6mm; border-bottom: 1px solid #eee; margin-bottom: 6mm; }
        .brand { font-weight: bold; letter-spacing: 0.5px; }
        .art-wrap { flex: 1; display: flex; align-items: center; justify-content: center; padding: 4mm 0; min-height: 200mm; }
        .art-wrap img { max-width: 100%; max-height: 210mm; width: auto; height: auto; object-fit: contain; }
        .page-bottom { display: flex; justify-content: space-between; font-size: 12px; color: #666; padding-top: 6mm; border-top: 1px solid #eee; margin-top: 6mm; }
        .name { font-weight: bold; font-size: 14px; color: #444; }
        @media screen { body { background: #f5f5f5; padding: 20px; } .page { background: #fff; margin: 0 auto 20px; max-width: 210mm; box-shadow: 0 2px 10px rgba(0,0,0,0.1); padding: 12mm; } }
      </style></head><body>${pagesHtml}
      <script>
        let loaded = 0;
        const imgs = document.querySelectorAll('img');
        const total = imgs.length;
        function done() { loaded++; if (loaded >= total) { setTimeout(() => { window.print(); }, 300); } }
        imgs.forEach(img => { if (img.complete) done(); else { img.onload = done; img.onerror = done; } });
        if (total === 0) window.print();
      <\/script>
      </body></html>`);
    win.document.close();
    setPaperNote(null);
  };

  const handlePrintSelected = () => {
    const items = ILLUSTRATIONS.filter(i => selected.has(i.id));
    if (items.length === 0) { setPaperNote('Please select at least one page to print.'); return; }
    printItems(items);
  };
  const handlePrintAll = () => printItems(ILLUSTRATIONS);

  return (
    <div className="printable-page">
      <div className="print-hero">
        <div className="container">
          <p className="pill">Printable Colouring Book</p>
          <h1 className="print-title">Print &amp; Colour at Home</h1>
          <p className="print-lead">Download individual pages or print the whole {TOTAL}-page colouring book. Perfect for crayons, pencils, and markers.</p>
          <div className="print-hero-actions">
            <button className="btn-primary" onClick={handlePrintAll}>🖨️ Print All {TOTAL} Pages</button>
            <button className="btn-secondary" onClick={handlePrintSelected}>Print Selected ({selected.size})</button>
          </div>
          {paperNote && <p className="print-note">{paperNote}</p>}
        </div>
      </div>

      <div className="container print-layout">
        <div className="print-tips">
          <div className="tip-card"><span className="tip-icon">📄</span><div><strong>A4 Paper</strong><p>All pages are formatted for standard A4 printing.</p></div></div>
          <div className="tip-card"><span className="tip-icon">🖍️</span><div><strong>Clean Outlines</strong><p>Thick black lines that are easy for little hands to colour inside.</p></div></div>
          <div className="tip-card"><span className="tip-icon">✨</span><div><strong>High Quality</strong><p>Crisp vector illustrations that print beautifully.</p></div></div>
        </div>

        <div className="print-toolbar">
          <div className="print-filters">
            <label className="print-filter-label">Category:</label>
            <select className="print-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name} ({c.count})</option>)}
            </select>
          </div>
          <div className="print-select-actions">
            <button className="link-btn" onClick={selectAll}>Select all shown</button>
            <button className="link-btn" onClick={clearAll}>Clear selection</button>
          </div>
        </div>

        <div className="print-grid">
          {list.map(item => {
            const isSel = selected.has(item.id);
            return (
              <div key={item.id} className={`print-card ${isSel ? 'selected' : ''}`}>
                <label className="print-check">
                  <input type="checkbox" checked={isSel} onChange={() => toggle(item.id)} />
                  <span className="print-check-ui">{isSel ? '✓' : ''}</span>
                </label>
                <div className="print-card-art" onClick={() => toggle(item.id)}>
                  <img src={item.file} alt={item.name} loading="lazy" />
                </div>
                <div className="print-card-info">
                  <span className="print-card-num">Page {item.number}</span>
                  <h3>{item.name}</h3>
                  <div className="print-card-actions">
                    <button className="mini-btn" onClick={() => downloadOne(item)}>Download</button>
                    <button className="mini-btn" onClick={() => printItems([item])}>Print</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
