
import { useState } from "react";

interface HotelImageProps {
  image: string;
  title: string;
}

export const HotelImage = ({ image, title }: HotelImageProps) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    console.error("Failed to load hotel image:", title, image);
    setImageError(true);
  };

  // Check if the image is the common placeholder image that's being used for all hotels
  const isPlaceholderImage = image === "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png";
  
  // Use a different image for each hotel in London data
  const getAlternativeImage = () => {
    // A map of alternative images for hotels when their main image fails or is a placeholder
    const alternatives = [
      "/lovable-uploads/7d5957b5-05ba-46fe-abbd-896dafa33e82.png",
      "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
      "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
      "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
      "/lovable-uploads/0316ccfe-3e1e-449e-9eb0-01aea4bdfe70.png",
      "/lovable-uploads/152b3018-6bc8-439c-a3a4-f209a349639d.png"
    ];
    
    // Get a pseudo-random image based on the hotel title's length
    // This ensures the same hotel always gets the same alternative image
    const titleHash = title.length % alternatives.length;
    return alternatives[titleHash];
  };

  return (
    <div className="h-[200px] overflow-hidden">
      <img
        src={imageError || isPlaceholderImage ? getAlternativeImage() : image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        onError={handleImageError}
        loading="lazy"
      />
    </div>
  );
};
