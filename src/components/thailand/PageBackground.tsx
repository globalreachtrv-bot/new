
import { ReactNode } from "react";

interface PageBackgroundProps {
  children: ReactNode;
  backgroundImage: string;
}

export const PageBackground = ({ children, backgroundImage }: PageBackgroundProps) => {
  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-green-950/90 via-gray-900/80 to-gray-900/90 backdrop-blur-sm" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
