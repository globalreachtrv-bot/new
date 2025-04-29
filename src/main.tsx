
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

React.useEffect(() => {
  const { state } = window.history;
  
  if (state && typeof state === 'object' && 'scrollToId' in state) {
    const scrollToId = state.scrollToId;
    setTimeout(() => {
      const element = document.getElementById(scrollToId as string);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        console.log(`Scrolled to element with id: ${scrollToId}`);
      }
    }, 100);
  }
}, [window.location.pathname]);
