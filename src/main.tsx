
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.tsx'
import './index.css'

// Force cache invalidation by adding timestamp to localStorage
const timestamp = new Date().getTime();
localStorage.setItem('app_version', timestamp.toString());

// Clear all caches on load
if ('caches' in window) {
  caches.keys().then((names) => {
    names.forEach(name => {
      caches.delete(name);
    });
  });
}

// Clear localStorage items that might be causing issues
localStorage.removeItem('react-router-location');

// Add event listener to detect when new versions are available
window.addEventListener('load', () => {
  // Check every minute for new deployments
  setInterval(() => {
    fetch(`/version.txt?t=${new Date().getTime()}`, {
      cache: 'no-store',
      headers: {
        'Pragma': 'no-cache',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      }
    })
      .then(response => response.text())
      .then(version => {
        const currentVersion = localStorage.getItem('app_version');
        if (currentVersion && version && version !== currentVersion) {
          // New version detected, reload the page
          console.log('New version detected, reloading...');
          window.location.reload();
        }
      })
      .catch(err => console.log('Version check error:', err));
  }, 60000); // 1 minute
});

// Add debugging for routing issues
window.addEventListener('popstate', (event) => {
  console.log('Navigation occurred:', {
    state: event.state,
    location: window.location.href,
    timestamp: new Date().toISOString()
  });
});

// Debug routing on initial load
console.log('App initialized with route:', {
  pathname: window.location.pathname,
  search: window.location.search,
  hash: window.location.hash,
  href: window.location.href
});

// Create a version.txt file with the current timestamp in the public folder
const versionElement = document.createElement('div');
versionElement.id = 'app-version';
versionElement.style.display = 'none';
versionElement.textContent = timestamp.toString();
document.body.appendChild(versionElement);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
