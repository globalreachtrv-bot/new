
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

  // Check for new deployments only once every 5 minutes with robust error handling
  const versionCheckInterval = 300000; // 5 minutes instead of 1 minute
  let lastVersionCheck = Date.now();
  let consecutiveFailures = 0;
  
  setInterval(() => {
    const now = Date.now();
    // Skip checks if it's been less than the interval
    if (now - lastVersionCheck < versionCheckInterval) {
      return;
    }
    
    // Update last check time
    lastVersionCheck = now;
    
    // Add random delay to prevent all clients checking at once
    setTimeout(() => {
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
          consecutiveFailures = 0; // Reset failure counter on success
          return response.text();
        })
        .then(version => {
          // Clean up the version strings before comparing
          const retrievedVersion = version ? version.trim() : '';
          const currentVersion = localStorage.getItem('app_version');
          
          console.log('Version check result:', { 
            retrieved: retrievedVersion, 
            current: currentVersion,
            timestamp: new Date().toISOString()
          });
          
          // Only reload if we have a valid version and it's different
          if (currentVersion && 
              retrievedVersion && 
              retrievedVersion !== currentVersion.trim() &&
              retrievedVersion !== '1.5.5') { // Compare with expected version
            console.log('New version detected, reloading...');
            window.location.reload();
          }
        })
        .catch(err => {
          console.warn('Version check error:', err);
          consecutiveFailures++;
          
          // Only log heavily if we have multiple failures
          if (consecutiveFailures > 3) {
            console.error(`Multiple version check failures (${consecutiveFailures}):`, err);
          }
          // Continue operation even if version check fails
        });
    }, Math.random() * 10000); // Random delay up to 10 seconds
  }, 60000); // Check every minute, but respect the versionCheckInterval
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
