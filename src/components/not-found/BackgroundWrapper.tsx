
import { ReactNode, useEffect, useState } from "react";

interface BackgroundWrapperProps {
  children: ReactNode;
}

export const BackgroundWrapper = ({ children }: BackgroundWrapperProps) => {
  // Add a fallback in case the image doesn't load
  const [imageLoaded, setImageLoaded] = useState(true);
  const backgroundImage = "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')";
  
  useEffect(() => {
    // Check if the background image loads
    const img = new Image();
    img.src = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05";
    img.onload = () => setImageLoaded(true);
    img.onerror = () => {
      console.error("Background image failed to load, using fallback");
      setImageLoaded(false);
    };
  }, []);

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black/70 via-black/50 to-black/70" 
      style={{
        backgroundImage: imageLoaded ? backgroundImage : "none",
        backgroundColor: imageLoaded ? "transparent" : "#1a1a1a",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="text-center bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg max-w-md w-full">
        {children}
      </div>
    </div>
  );
};
