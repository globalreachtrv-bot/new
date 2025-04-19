
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.tsx'
import './index.css'

// Clear cache and version management
const timestamp = new Date().getTime();
localStorage.setItem('app_version', timestamp.toString());
console.log('App initialized with version:', timestamp);

// Force clear all caches on load to ensure fresh content
if ('caches' in window) {
  caches.keys().then((names) => {
    names.forEach(name => {
      console.log('Clearing cache:', name);
      caches.delete(name);
    });
  });
}

// Clear problematic localStorage items
localStorage.removeItem('react-router-location');
console.log('Cleared react-router-location from localStorage');

// Add event listener to detect when new versions are available
window.addEventListener('load', () => {
  // Log initial route info for debugging
  console.log('Initial route info:', {
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
    href: window.location.href,
    baseUrl: document.querySelector('base')?.getAttribute('href')
  });

  // Add additional debug info
  console.log('Document properties:', {
    dir: document.dir,
    documentElement: {
      dir: document.documentElement.dir,
      lang: document.documentElement.lang
    },
    characterSet: document.characterSet
  });

  // Check every minute for new deployments with robust error handling
  setInterval(() => {
    const checkUrl = `/version.txt?t=${new Date().getTime()}`;
    console.log('Checking for new version at:', checkUrl);
    
    fetch(checkUrl, {
      cache: 'no-store',
      headers: {
        'Pragma': 'no-cache',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.text();
      })
      .then(version => {
        console.log('Version check result:', { retrieved: version, current: localStorage.getItem('app_version') });
        const currentVersion = localStorage.getItem('app_version');
        if (currentVersion && version && version.trim() !== currentVersion.trim()) {
          console.log('New version detected, reloading...');
          window.location.reload();
        }
      })
      .catch(err => {
        console.warn('Version check error:', err);
        // Continue operation even if version check fails
      });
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

// Create a version element in the DOM for debugging
const versionElement = document.createElement('div');
versionElement.id = 'app-version';
versionElement.style.display = 'none';
versionElement.textContent = timestamp.toString();
document.body.appendChild(versionElement);
console.log('Version element added to DOM');

// Define the normalizeRoute function on the window object
window.normalizeRoute = function(path: string): string {
  const baseHref = document.querySelector('base')?.getAttribute('href') || '/';
  const basePath = baseHref.endsWith('/') ? baseHref.slice(0, -1) : baseHref;
  
  // Remove the base path if it's at the beginning of the route
  if (basePath !== '/' && path.startsWith(basePath)) {
    path = path.slice(basePath.length);
  }
  
  // Ensure path starts with /
  if (!path.startsWith('/')) {
    path = '/' + path;
  }
  
  console.log('Normalized route:', { original: window.location.pathname, normalized: path });
  return path;
};

// Fix for history API and base tag issues
const originalPushState = history.pushState;
history.pushState = function(state, title, url) {
  if (url && typeof url === 'string') {
    // Add base path if needed
    if (url.startsWith('/') && !url.startsWith('//')) {
      // Make sure URL doesn't get double-slashed
      const baseHref = document.querySelector('base')?.getAttribute('href') || '/';
      const basePath = baseHref.endsWith('/') ? baseHref.slice(0, -1) : baseHref;
      if (basePath !== '/') {
        url = basePath + url;
        console.log('Adjusted URL with base path:', url);
      }
    }
  }
  console.log('pushState called with:', { state, title, url });
  return originalPushState.call(this, state, title, url);
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
