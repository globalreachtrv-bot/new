
import { useState, useEffect } from 'react';

export const useScrollPosition = () => {
  // Only initialize the hook if we're in a browser environment
  if (typeof window === 'undefined') {
    return 0;
  }
  
  const [scrollPosition, setScrollPosition] = useState(0);
  
  useEffect(() => {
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
