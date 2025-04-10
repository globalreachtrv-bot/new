
import { useState, useEffect } from 'react';

export const useScrollPosition = () => {
  // Initialize with 0 for server-side rendering
  const [scrollPosition, setScrollPosition] = useState(0);
  
  useEffect(() => {
    // This effect only runs in the browser
    const updatePosition = () => {
      setScrollPosition(window.scrollY);
    };
    
    // Set initial position
    updatePosition();
    
    // Add event listener
    window.addEventListener("scroll", updatePosition);
    
    // Clean up
    return () => window.removeEventListener("scroll", updatePosition);
  }, []);
  
  return scrollPosition;
};
