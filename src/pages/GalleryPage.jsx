import { useState, useMemo, useEffect } from 'react';
import { ILLUSTRATIONS } from '../data/illustrations.js';
import { CATEGORIES } from '../data/categories.js';
import { TOTAL } from '../data/illustrations.js';
import './GalleryPage.css';

function getCatFromHash() {
  const hash = window.location.hash;
  const m = hash.match(/[?&]cat=([^&]+)/);
  return m ? decodeURIComponent(m[1]) : 'all';
}

export default function GalleryPage({ onNavigate, favorites, completed, onToggleFavorite }) {
  const [category, setCategory] = useState(getCatFromHash());
  const [query, setQuery] = useState('');
  const [showFavs, setShowFavs] = useState(false);

  useEffect(() => {
    const onHash = () => setCategory(getCatFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const filtered = useMemo(() => {
    let list = ILLUSTRATIONS;
    if (category && category !== 'all') list = list.filter(i => i.category === category);
    if (showFavs) list = list.filter(i => favorites.includes(i.id));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(i => i.name.toLowerCase().includes(q) || i.categoryName.toLowerCase().includes(q));
    }
    return list;
  }, [category, query, showFavs, favorites]);

  const activeCat = CATEGORIES.find(c => c.id === category) || CATEGORIES[0];

  return (
    <div className="gallery-page">
      <div className="gallery-hero">
        <div className="container">
          <p className="pill">The Collection</p>
          <h1 className="gallery-title">All {ILLUSTRATIONS.length} Colouring Pages</h1>
          <p className="gallery-lead">Pick a picture, grab your colours, and let your imagination run wild.</p>
        </div>
      </div>

      <div className="container gallery-layout">
        <div className="gallery-toolbar">
          <div className="search-wrap">
            <span className="search-icon">🔎</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search for a picture... (e.g. bunny, unicorn, rocket)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && <button className="search-clear" onClick={() => setQuery('')} aria-label="Clear search">✕</button>}
          </div>
          <label className="fav-filter">
            <input type="checkbox" checked={showFavs} onChange={e => setShowFavs(e.target.checked)} />
            <span>❤️ Favourites only</span>
          </label>
        </div>

        <div className="category-pills">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`cat-pill ${category === cat.id ? 'active' : ''}`}
              onClick={() => { setCategory(cat.id); window.location.hash = cat.id === 'all' ? '/gallery' : `/gallery?cat=${cat.id}`; }}
            >
              <span className="cat-pill-icon">{cat.icon}</span>
              <span className="cat-pill-name">{cat.name}</span>
              <span className="cat-pill-count">{cat.count}</span>
            </button>
          ))}
        </div>

        <div className="gallery-meta">
          <span>Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'page' : 'pages'} {activeCat.id !== 'all' ? `in ${activeCat.name}` : ''}</span>
          <span className="gallery-progress-note">{completed.length} of {ILLUSTRATIONS.length} completed</span>
        </div>

        {filtered.length === 0 ? (
          <div className="gallery-empty">
            <div className="empty-icon">🎨</div>
            <h3>No pages found</h3>
            <p>Try a different search or category.</p>
            <button className="btn-secondary" onClick={() => { setQuery(''); setCategory('all'); setShowFavs(false); window.location.hash='/gallery'; }}>Show all pages</button>
          </div>
        ) : (
          <div className="gallery-grid">
            {filtered.map(item => {
              const isFav = favorites.includes(item.id);
              const isDone = completed.includes(item.id);
              return (
                <article key={item.id} className="gallery-card">
                  <button className={`fav-btn ${isFav ? 'fav' : ''}`} onClick={(e) => { e.stopPropagation(); onToggleFavorite(item.id); }} aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'} title={isFav ? 'Remove from favourites' : 'Add to favourites'}>
                    {isFav ? '♥' : '♡'}
                  </button>
                  {isDone && <span className="done-badge" title="Completed!">✓ Done</span>}
                  <button className="gallery-card-hit" onClick={() => onNavigate(`/studio/${item.id}`)}>
                    <div className="gallery-card-art">
                      <img src={item.file} alt={item.name} loading="lazy" />
                    </div>
                    <div className="gallery-card-info">
                      <span className="gallery-card-num">Page {item.number}</span>
                      <h3 className="gallery-card-name">{item.name}</h3>
                      <span className="gallery-card-cat">{item.categoryName}</span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
