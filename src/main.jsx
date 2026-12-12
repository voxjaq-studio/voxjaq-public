import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/sora';
import '@fontsource-variable/inter';
import './styles/global.css';
import App from './App.jsx';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Content is visible without JavaScript. Once the app starts, sections
// already on screen stay visible and only those further down fade in.
const vh = window.innerHeight;
document.querySelectorAll('[data-reveal]').forEach((el) => {
  if (el.getBoundingClientRect().top < vh) el.classList.add('is-visible');
});
document.documentElement.classList.add('js');

// Prerendered pages are hydrated; the dev server renders from scratch.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
