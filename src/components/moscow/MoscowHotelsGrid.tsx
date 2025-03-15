import React, { useContext } from 'react';
import { LanguageContext } from '../../App';
import { MoscowHotelCard, MoscowHotelCardProps } from './MoscowHotelCard';

interface MoscowHotelsGridProps {
  moscowHotels: {
    title: string;
    stars: number;
    description: string;
    image: string;
    price: string;
  }[];
  handleBookNow: (hotel: { title: string; price: string }) => void;
}

export const MoscowHotelsGrid: React.FC<MoscowHotelsGridProps> = ({ moscowHotels, handleBookNow }) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {moscowHotels.map((hotel, index) => (
        <MoscowHotelCard
          key={index}
          title={hotel.title}
          stars={hotel.stars}
          description={hotel.description}
          images={hotel.image} // Changed from `image` to `images` to match the component's prop requirements
          index={index}
          price={hotel.price}
          onBookNow={(hotel) => handleBookNow(hotel)}
        />
      ))}
    </div>
  );
};
