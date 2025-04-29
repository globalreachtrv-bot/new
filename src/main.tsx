import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.tsx'
import './index.css'

// Clear cache and version management with unique timestamp
const timestamp = new Date().getTime();
const appVersion = `1.7.21-${timestamp}`;
localStorage.setItem('app_version', appVersion);
console.log('App initialized with version:', appVersion);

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
localStorage.removeItem('app-package-data'); // Clear any cached package data
console.log('Cleared potentially problematic items from localStorage');

// Add event listener to detect when new versions are available
window.addEventListener('load', () => {
  // Special handling for direct URL access - make sure React Router handles it correctly
  if (window.directUrlAccess) {
    console.log('Handling direct URL access in main.tsx:', window.directUrlAccess);
    // The app will read this from window.directUrlAccess
  }
  
  // Handle initial path recovery for direct URL access
  const initialPath = sessionStorage.getItem('initialPath');
  if (initialPath) {
    console.log('Found initial path in session storage:', initialPath);
    // Clear it so we don't keep trying to use it
    sessionStorage.removeItem('initialPath');
  }

  // Log initial route info for debugging
  console.log('Initial route info:', {
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
    href: window.location.href,
    baseUrl: document.querySelector('base')?.getAttribute('href')
  });

  // Check for new deployments with robust error handling
  const versionCheckInterval = 60000; // Every minute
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
              retrievedVersion !== currentVersion.split('-')[0]) {
            console.log('New version detected, reloading...');
            
            // Clear caches before reload
            if ('caches' in window) {
              caches.keys().then(names => {
                Promise.all(names.map(name => caches.delete(name)))
                  .then(() => {
                    console.log('All caches cleared before reload');
                    window.location.reload();
                  });
              });
            } else {
              window.location.reload();
            }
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
    }, Math.random() * 5000); // Random delay up to 5 seconds
  }, versionCheckInterval);
});

// Add debugging for routing issues
window.addEventListener('popstate', (event) => {
  console.log('Navigation occurred:', {
    state: event.state,
    location: window.location.href,
    timestamp: new Date().toISOString()
  });
});

// Fix for history API and base tag issues
const originalPushState = history.pushState;
history.pushState = function(state, title, url) {
  if (url && typeof url === 'string') {
    console.log('pushState called with:', { url });
    try {
      // Make sure URL is properly formatted
      if (url.startsWith('/') && !url.startsWith('//') && document.querySelector('base')) {
        // Make sure URL doesn't get double-slashed
        const baseHref = document.querySelector('base')?.getAttribute('href') || '/';
        if (baseHref !== '/' && !url.startsWith(baseHref)) {
          const basePath = baseHref.endsWith('/') ? baseHref.slice(0, -1) : baseHref;
          url = basePath + url;
          console.log('Adjusted URL with base path:', url);
        }
      }
    } catch (e) {
      console.error('Error in pushState override:', e);
    }
  }
  return originalPushState.call(this, state, title, url);
};

// Fix for replaceState too
const originalReplaceState = history.replaceState;
history.replaceState = function(state, title, url) {
  if (url && typeof url === 'string') {
    console.log('replaceState called with:', { url });
    // Same fix as pushState
    if (url.startsWith('/') && !url.startsWith('//') && document.querySelector('base')) {
      const baseHref = document.querySelector('base')?.getAttribute('href') || '/';
      if (baseHref !== '/' && !url.startsWith(baseHref)) {
        const basePath = baseHref.endsWith('/') ? baseHref.slice(0, -1) : baseHref;
        url = basePath + url;
        console.log('Adjusted URL with base path:', url);
      }
    }
  }
  return originalReplaceState.call(this, state, title, url);
};

// Global normalizeRoute helper
window.normalizeRoute = function(path) {
  if (!path) return '/';
  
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

// Create a version element in the DOM for debugging
const versionElement = document.createElement('div');
versionElement.id = 'app-version';
versionElement.style.display = 'none';
versionElement.textContent = appVersion;
document.body.appendChild(versionElement);
console.log('Version element added to DOM');

// Add a special handler to detect and fix deep navigation issues
window.addEventListener('DOMContentLoaded', () => {
  // Check if we're on a direct URL
  if (window.location.pathname !== '/' && !document.referrer) {
    console.log('SPA: Initial direct URL navigation detected');
    
    // Force the router to recognize the current URL
    const event = new CustomEvent('spa-direct-navigation', {
      detail: {
        path: window.location.pathname,
        search: window.location.search,
        hash: window.location.hash
      }
    });
    window.dispatchEvent(event);
  }
});

// Update version.txt
fetch('/version.txt')
  .then(response => response.text())
  .then(version => {
    console.log('Current version from version.txt:', version.trim());
  })
  .catch(err => {
    console.warn('Could not fetch version.txt:', err);
  });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
