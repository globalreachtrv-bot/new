
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.tsx'
import './index.css'

// Clear cache for fresh content
console.log('App initializing - clearing cache');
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

// Add debugging for routing issues
window.addEventListener('popstate', (event) => {
  console.log('Navigation event:', {
    state: event.state,
    location: window.location.href,
    timestamp: new Date().toISOString()
  });
});

// Fix for history API and base tag issues
const originalPushState = history.pushState;
history.pushState = function(state, title, url) {
  if (url && typeof url === 'string') {
    console.log('pushState called with:', { state, title, url });
  }
  return originalPushState.call(this, state, title, url);
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
