import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import '@fontsource-variable/archivo/wdth.css';
import './styles.css';
import App from './App';

// The one-file preview has no server rewrites, so it uses hash URLs.
const Router = import.meta.env.MODE === 'single' ? HashRouter : BrowserRouter;
const url = import.meta.env.VITE_SITE_URL as string | undefined;
if (url) {
  const l = document.createElement('link'); l.rel = 'canonical'; l.href = url; document.head.appendChild(l);
}

createRoot(document.getElementById('root')!).render(<StrictMode><Router><App /></Router></StrictMode>);
