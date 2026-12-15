import { useState } from 'react';
import { TOTAL } from '../data/illustrations.js';

export default function Header({ route, onNavigate, completedCount }) {
  const [open, setOpen] = useState(false);
  const go = (path) => { onNavigate(path); setOpen(false); };
  const link = (path, label, badge) => (
    <button
      className={`nav-link ${route === path ? 'active' : ''}`}
      onClick={() => go(path)}
    >
      {label}
      {badge ? <span className="nav-badge">{badge}</span> : null}
    </button>
  );
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" onClick={() => go('/')} role="button" tabIndex={0} onKeyDown={(e)=>e.key==='Enter'&&go('/')}>
          <div className="brand-mark">🎨</div>
          <div>
            <div className="brand-name">My Little <span>Coloring</span> World</div>
            <div className="brand-tag">Little hands, big imagination</div>
          </div>
        </div>
        <button className="mobile-nav-toggle" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>
          {open ? '✕' : '☰'}
        </button>
        <nav className={`main-nav ${open ? 'open' : ''}`}>
          {link('/', 'Home')}
          {link('/gallery', `All ${TOTAL} Pages`, completedCount > 0 ? `${completedCount}/${TOTAL}` : null)}
          {link('/printable', 'Printable Book')}
          {link('/about', 'How to Use')}
        </nav>
      </div>
    </header>
  );
}
