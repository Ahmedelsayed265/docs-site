import { createRoot, hydrateRoot } from 'react-dom/client'; import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/readex-pro/index.css'; import './styles.css'; import App from './App.jsx'; import { ready } from './guides.js';
const root = document.getElementById('root'), app = <BrowserRouter basename={import.meta.env.BASE_URL}><App /></BrowserRouter>;
// the ready-made HTML is only reused when it is really for this address; otherwise the page is drawn fresh
const here = '/' + location.pathname.slice(import.meta.env.BASE_URL.length).replace(/\/$/, ''), same = !location.search && root.dataset.page === here;
ready(location.pathname.slice(import.meta.env.BASE_URL.length)).then(() => (same ? hydrateRoot(root, app) : createRoot(root).render(app)));
