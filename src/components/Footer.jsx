import { TOTAL } from '../data/illustrations.js';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-name">My Little <span style={{color:'#C48BB3'}}>Coloring</span> World</div>
            <p>A premium creative space where little hands bring big imaginations to life. {TOTAL} adorable colouring adventures for kids aged 3–8.</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <button onClick={() => onNavigate('/')}>Home</button>
            <button onClick={() => onNavigate('/gallery')}>All {TOTAL} Pages</button>
            <button onClick={() => onNavigate('/printable')}>Printable Book</button>
            <button onClick={() => onNavigate('/about')}>How to Use</button>
          </div>
          <div className="footer-col">
            <h4>Categories</h4>
            <button onClick={() => onNavigate('/gallery?cat=nature')}>Flowers & Nature</button>
            <button onClick={() => onNavigate('/gallery?cat=fantasy')}>Fantasy & Magic</button>
            <button onClick={() => onNavigate('/gallery?cat=sea')}>Underwater World</button>
            <button onClick={() => onNavigate('/gallery?cat=bugs')}>Birds & Insects</button>
          </div>
          <div className="footer-col">
            <h4>For Parents</h4>
            <button onClick={() => onNavigate('/about')}>Colouring Tips</button>
            <button onClick={() => onNavigate('/printable')}>Print at Home</button>
            <button onClick={() => onNavigate('/about')}>About This Book</button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 My Little Coloring World. Made with love for little artists.</span>
          <span>{TOTAL} unique colouring adventures</span>
        </div>
      </div>
    </footer>
  );
}
