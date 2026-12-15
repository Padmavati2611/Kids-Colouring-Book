import { ILLUSTRATIONS, TOTAL } from '../data/illustrations.js';
import { CATEGORIES } from '../data/categories.js';
import './HomePage.css';

const PREVIEW_IDS = ['animal-01','fantasy-01','sea-01','nature-07','vehicles-04','food-02','bugs-01','space-02'];

export default function HomePage({ onNavigate }) {
  const previews = PREVIEW_IDS.map(id => ILLUSTRATIONS.find(i => i.id === id)).filter(Boolean);
  const featuredCats = CATEGORIES.filter(c => c.id !== 'all').slice(0, 6);
  const categoryCount = CATEGORIES.filter(c => c.id !== 'all').length;

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg-decor">
          <span className="float-shape s1">☁️</span>
          <span className="float-shape s2">⭐</span>
          <span className="float-shape s3">🌸</span>
          <span className="float-shape s4">🦋</span>
          <span className="float-shape s5">✨</span>
          <span className="float-shape s6">☁️</span>
          <span className="float-shape s7">🌈</span>
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">A Premium Digital Colouring Book</p>
            <h1 className="hero-title">
              <span className="hero-title-top">Welcome to Your</span>
              <span className="hero-title-main">Little Creative <span className="highlight-word">World!</span></span>
            </h1>
            <p className="hero-tagline">"Little Hands, Big Imagination!"</p>
            <p className="hero-desc">
              Discover {TOTAL} adorable colouring adventures. Bring your imagination to life with
              beautiful colours, playful characters and endless creativity — all in one magical place.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => onNavigate('/studio/animal-01')}>
                <span className="btn-icon">🎨</span> Start Colouring
              </button>
              <button className="btn-secondary" onClick={() => onNavigate('/gallery')}>
                Explore All Pages
              </button>
            </div>
            <div className="hero-trust">
              <div className="trust-item"><span className="trust-num">{TOTAL}</span><span className="trust-label">Unique Pages</span></div>
              <div className="trust-divider" />
              <div className="trust-item"><span className="trust-num">{categoryCount}</span><span className="trust-label">Fun Categories</span></div>
              <div className="trust-divider" />
              <div className="trust-item"><span className="trust-num">Ages 3–8</span><span className="trust-label">Perfect For</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-collage">
              <div className="collage-card collage-main">
                <img src="/illustrations/references/animal-01.svg" alt="Bunny colouring preview" />
                <div className="collage-badge">{TOTAL} Pages</div>
              </div>
              <div className="collage-card collage-float collage-float-a">
                <img src="/illustrations/references/fantasy-01.svg" alt="Unicorn preview" />
              </div>
              <div className="collage-card collage-float collage-float-b">
                <img src="/illustrations/references/sea-01.svg" alt="Fish preview" />
              </div>
              <div className="collage-sticker sticker-a">🌈</div>
              <div className="collage-sticker sticker-b">⭐</div>
              <div className="collage-sticker sticker-c">🦋</div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path fill="#FFFFFF" d="M0,40 C180,90 360,90 540,60 C720,30 900,0 1080,20 C1260,40 1380,70 1440,60 L1440,90 L0,90 Z"/></svg>
        </div>
      </section>

      <section className="features-strip">
        <div className="container features-strip-inner">
          <div className="feature-pill-item"><span className="fp-icon">🖌️</span><span>Draw &amp; Paint Freely</span></div>
          <div className="feature-pill-item"><span className="fp-icon">🪣</span><span>Tap-to-Fill Magic</span></div>
          <div className="feature-pill-item"><span className="fp-icon">💾</span><span>Save Your Artwork</span></div>
          <div className="feature-pill-item"><span className="fp-icon">🖨️</span><span>Print at Home</span></div>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <p className="pill" style={{display:'inline-block', margin:'0 auto 14px'}}>Explore the collection</p>
          <h2 className="section-title">A world of things to colour</h2>
          <p className="section-sub">From cuddly animals to magical unicorns, there is a perfect page for every little artist.</p>
          <div className="category-showcase">
            {featuredCats.map((cat, i) => {
              const sample = ILLUSTRATIONS.find(it => it.category === cat.id);
              const palettes = ['#FFF0F3','#F3EEFF','#E9FBF7','#FFF6E6','#EEF5FF','#FFFBE6'];
              return (
                <button key={cat.id} className="category-card" onClick={() => onNavigate(`/gallery?cat=${cat.id}`)} style={{'--cat-bg': palettes[i % palettes.length]}}>
                  <div className="category-card-art">
                    {sample && <img src={sample.reference} alt={cat.name} loading="lazy" />}
                  </div>
                  <div className="category-card-body">
                    <span className="category-icon">{cat.icon}</span>
                    <h3>{cat.name}</h3>
                    <p>{cat.count} pages</p>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="section-cta">
            <button className="btn-secondary" onClick={() => onNavigate('/gallery')}>See All {categoryCount} Categories →</button>
          </div>
        </div>
      </section>

      <section className="home-section preview-section">
        <div className="container">
          <p className="pill">A peek inside</p>
          <h2 className="section-title">{TOTAL} adorable colouring adventures</h2>
          <p className="section-sub">Each page is lovingly designed with clean outlines and big spaces perfect for little hands.</p>
          <div className="preview-grid">
            {previews.map(item => (
              <button key={item.id} className="preview-card" onClick={() => onNavigate(`/studio/${item.id}`)}>
                <div className="preview-card-art">
                  <img src={item.reference} alt={item.name} loading="lazy" />
                </div>
                <div className="preview-card-meta">
                  <span className="preview-name">{item.name}</span>
                  <span className="preview-cat">{item.categoryName}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="section-cta">
            <button className="btn-primary" onClick={() => onNavigate('/gallery')}>Explore All {TOTAL} Pages</button>
          </div>
        </div>
      </section>

      <section className="tools-banner">
        <div className="container tools-banner-inner">
          <div className="tools-banner-visual">
            <div className="tools-mockup">
              <div className="tools-mockup-top">
                <span className="dot pink"></span><span className="dot yellow"></span><span className="dot green"></span>
                <span className="tools-mockup-title">Colouring Studio</span>
              </div>
              <div className="tools-mockup-body">
                <div className="mock-palette">
                  {['#F48FB1','#FFCC80','#FFF59D','#A5D6A7','#90CAF9','#CE93D8','#BCAAA4'].map(c => (
                    <span key={c} className="mock-swatch" style={{background:c}} />
                  ))}
                </div>
                <div className="mock-canvas">
                  <img src="/illustrations/references/animal-02.svg" alt="Colouring preview" />
                </div>
              </div>
            </div>
          </div>
          <div className="tools-banner-copy">
            <p className="pill">The Colouring Studio</p>
            <h2>Made for little hands</h2>
            <p className="tools-lead">A gentle, easy-to-use colouring space designed just for children. No mess, no stress — just pure creativity.</p>
            <ul className="tools-list">
              <li><span className="tl-icon">🪣</span><div><strong>Tap-to-Fill Magic</strong><p>Tap any area to fill it with colour — stays neatly inside the lines.</p></div></li>
              <li><span className="tl-icon">🖌️</span><div><strong>Freehand Drawing</strong><p>Draw and doodle with fingers, a stylus, or a mouse.</p></div></li>
              <li><span className="tl-icon">🎨</span><div><strong>Beautiful Colour Palette</strong><p>Pick from cheerful colours or mix your own with the colour picker.</p></div></li>
              <li><span className="tl-icon">💾</span><div><strong>Save &amp; Print</strong><p>Save your masterpiece and come back later, or print it out to hang on the fridge.</p></div></li>
            </ul>
            <button className="btn-primary" onClick={() => onNavigate('/studio/animal-02')}>Try the Colouring Studio</button>
          </div>
        </div>
      </section>

      <section className="printable-banner">
        <div className="container printable-banner-inner">
          <div className="printable-banner-copy">
            <p className="pill">Printable colouring book</p>
            <h2>Prefer crayons and paper?</h2>
            <p>Download and print all {TOTAL} pages as a beautiful A4 colouring book. Perfect for quiet time, travel, classrooms, or rainy afternoons.</p>
            <button className="btn-secondary" onClick={() => onNavigate('/printable')}>Get the Printable Book</button>
          </div>
          <div className="printable-banner-visual">
            <div className="paper-stack">
              <div className="paper-sheet sheet-3"></div>
              <div className="paper-sheet sheet-2"></div>
              <div className="paper-sheet sheet-1">
                <img src="/illustrations/animal-03.svg" alt="Printable page preview" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section parent-note">
        <div className="container parent-note-inner">
          <div className="parent-note-icon">💝</div>
          <h2 className="section-title">Made with love for little artists</h2>
          <p className="section-sub">My Little Coloring World is designed to spark creativity, build confidence, and give children a calm, joyful space to express themselves. No ads, no accounts, no complicated menus — just open and colour.</p>
        </div>
      </section>
    </div>
  );
}
