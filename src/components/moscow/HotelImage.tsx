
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

  return (
    <div className="h-[200px] overflow-hidden relative bg-gray-100">
      <img
        src={imageError ? "/placeholder.svg" : image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        onError={handleImageError}
        loading="lazy"
      />
      {imageError && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <span className="text-sm">{title}</span>
        </div>
      )}
    </div>
  );
};
