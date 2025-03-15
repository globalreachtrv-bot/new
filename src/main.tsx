
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.tsx'
import './index.css'

// Force cache invalidation by adding timestamp to localStorage
const timestamp = new Date().getTime();
localStorage.setItem('app_version', timestamp.toString());

// Add event listener to detect when new versions are available
window.addEventListener('load', () => {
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
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
