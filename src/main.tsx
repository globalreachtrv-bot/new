
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.tsx'
import './index.css'

// Enhanced debugging for application initialization
console.log('🚀 Initializing Fursan Travel App', {
  timestamp: new Date().toISOString(),
  debug: import.meta.env.VITE_APP_DEBUG === 'true'
});

// Clear cache and localStorage to prevent routing issues
console.log('Clearing potential cache conflicts');
if ('caches' in window) {
  caches.keys().then((names) => {
    names.forEach(name => {
      console.log('Clearing cache:', name);
      caches.delete(name);
    });
  });
}

localStorage.clear();
sessionStorage.clear();

// Enhanced route logging
window.addEventListener('popstate', (event) => {
  console.log('🌐 Navigation Event:', {
    state: event.state,
    location: window.location.href,
    timestamp: new Date().toISOString()
  });
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Global error handling
window.addEventListener('error', (event) => {
  console.error('🚨 Unhandled Error:', {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    error: event.error
  });
});
