
interface BackgroundImageProps {
  className?: string;
}

export const BackgroundImage = ({ className }: BackgroundImageProps) => {
  return (
    <div 
      className={`absolute inset-0 z-0 opacity-10 bg-center bg-cover bg-no-repeat pointer-events-none ${className || ''}`} 
      style={{ backgroundImage: "url('/lovable-uploads/e0c222fd-bcf4-46d9-b433-c3c8732c8a5d.png')" }}
    />
  );
};
