import { useState, useEffect, useCallback } from 'react';
import './App.css';
import HomePage from './pages/HomePage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import StudioPage from './pages/StudioPage.jsx';
import PrintablePage from './pages/PrintablePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { ILLUSTRATIONS } from './data/illustrations.js';

function getRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return hash;
}

export default function App() {
  const [route, setRoute] = useState(getRoute());
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mlcw_favorites') || '[]'); } catch { return []; }
  });
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mlcw_completed') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => { localStorage.setItem('mlcw_favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem('mlcw_completed', JSON.stringify(completed)); }, [completed]);

  const navigate = useCallback((path) => { window.location.hash = path; }, []);

  const toggleFavorite = useCallback((id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }, []);

  const markCompleted = useCallback((id) => {
    setCompleted(prev => prev.includes(id) ? prev : [...prev, id]);
  }, []);

  const unmarkCompleted = useCallback((id) => {
    setCompleted(prev => prev.filter(x => x !== id));
  }, []);

  // parse route
  let page = null;
  const studioMatch = route.match(/^\/studio\/(.+)$/);
  if (studioMatch) {
    const id = studioMatch[1];
    const index = ILLUSTRATIONS.findIndex(i => i.id === id);
    const item = ILLUSTRATIONS[index];
    page = <StudioPage
      item={item}
      index={index}
      total={ILLUSTRATIONS.length}
      all={ILLUSTRATIONS}
      onNavigate={navigate}
      onComplete={markCompleted}
      isFavorite={favorites.includes(id)}
      onToggleFavorite={toggleFavorite}
    />;
  } else if (route === '/gallery' || route.startsWith('/gallery?')) {
    page = <GalleryPage onNavigate={navigate} favorites={favorites} completed={completed} onToggleFavorite={toggleFavorite} />;
  } else if (route === '/printable') {
    page = <PrintablePage onNavigate={navigate} />;
  } else if (route === '/about') {
    page = <AboutPage />;
  } else {
    page = <HomePage onNavigate={navigate} favorites={favorites} completed={completed} />;
  }

  const isStudio = !!studioMatch;

  return (
    <div className="app">
      {!isStudio && <Header route={route} onNavigate={navigate} completedCount={completed.length} />}
      <main className={isStudio ? 'main-studio' : 'main'}>
        {page}
      </main>
      {!isStudio && <Footer onNavigate={navigate} />}
    </div>
  );
}
