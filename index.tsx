import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/**
 * PWA Service Worker Registration
 * Fixed origin mismatch by ensuring the script URL is relative to the window origin.
 */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Construct an absolute path on the current origin to avoid cross-origin registration errors
    // in sandboxed or proxied preview environments.
    const swPath = window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/')) + '/sw.js';
    const swUrl = window.location.origin + swPath.replace(/\/+/g, '/');

    navigator.serviceWorker.register(swUrl)
      .then(reg => {
        console.log('Service Worker registered successfully:', reg.scope);
      })
      .catch(err => {
        // Many sandboxed development environments restrict Service Workers.
        // We log a warning instead of a hard error to keep the app experience smooth.
        console.warn('Service Worker registration bypassed or failed:', err.message);
      });
  });
}
