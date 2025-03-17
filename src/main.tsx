
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import App from './App.tsx';
import './index.css';

// Force cache invalidation by adding timestamp to localStorage
const timestamp = new Date().getTime();
localStorage.setItem('app_version', timestamp.toString());

// Preconnect to essential domains for faster loading
const preconnectLinks = [
  { href: 'https://fonts.googleapis.com', crossOrigin: 'anonymous' },
  { href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' }
];

preconnectLinks.forEach(link => {
  const preconnect = document.createElement('link');
  preconnect.rel = 'preconnect';
  preconnect.href = link.href;
  if (link.crossOrigin) {
    preconnect.crossOrigin = link.crossOrigin;
  }
  document.head.appendChild(preconnect);
});

// Check for new versions periodically
const checkForUpdates = () => {
  // Check every 5 minutes for new deployments
  setInterval(() => {
    fetch(`/version.txt?t=${new Date().getTime()}`)
      .then(response => response.text())
      .then(version => {
        const currentVersion = localStorage.getItem('app_version');
        if (currentVersion && version && version !== currentVersion) {
          // New version detected, reload the page
          window.location.reload();
        }
      })
      .catch(err => console.log('Version check error:', err));
  }, 300000); // 5 minutes
};

// Initialize the app
const initApp = () => {
  const container = document.getElementById('root');
  if (container) {
    const root = createRoot(container);
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  }

  // Check for new versions
  checkForUpdates();
};

// Add event listener to detect when new versions are available
window.addEventListener('load', initApp);

// Register service worker for better offline experience if supported
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('ServiceWorker registered with scope: ', registration.scope);
      })
      .catch(err => {
        console.log('ServiceWorker registration failed: ', err);
      });
  });
}
