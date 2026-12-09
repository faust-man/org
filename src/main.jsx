import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter, useLocation } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import './style.css';
import App from './App';

function ScrollToLocation() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const Router = import.meta.env.MODE === 'github-pages' ? HashRouter : BrowserRouter;

createRoot(document.getElementById('root')).render(<Router><ScrollToLocation /><App /></Router>);
