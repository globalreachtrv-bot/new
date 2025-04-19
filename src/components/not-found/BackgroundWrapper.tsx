
import { ReactNode } from "react";

interface BackgroundWrapperProps {
  children: ReactNode;
}

export const BackgroundWrapper = ({ children }: BackgroundWrapperProps) => {
  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black/70 via-black/50 to-black/70" 
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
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
