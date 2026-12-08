import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/jetbrains-mono';
import './style.css';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

history.scrollRestoration = 'manual';
if (location.pathname.endsWith('/index.html')) history.replaceState(null, '', location.pathname.slice(0, -10) + location.search + location.hash);

// every page sits in the same folder, so the folder is the base wherever the site is hosted
createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={location.pathname.replace(/[^/]*$/, '')}>
    <App />
  </BrowserRouter>,
);
