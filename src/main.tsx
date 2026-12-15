import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/bakery.css';
import App from './App';

const rootEl = document.getElementById('root');

if (rootEl) {
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );

  if (rootEl.hasChildNodes() && rootEl.innerHTML.trim() !== '<!--app-html-->') {
    hydrateRoot(rootEl, app);
  } else {
    createRoot(rootEl).render(app);
  }
}
