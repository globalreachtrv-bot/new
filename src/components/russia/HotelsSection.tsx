
import { useState } from "react";
import { RussiaHotelCard } from "./HotelCard";

interface HotelData {
  title: string;
  stars: number;
  description: string;
  price: string;
  images: string[];
}

interface HotelsSectionProps {
  title: string;
  hotels: HotelData[];
  onBookNow: (hotel: any) => void;
  isEnglish: boolean;
}

export function HotelsSection({ title, hotels, onBookNow, isEnglish }: HotelsSectionProps) {
  return (
    <div className="max-w-6xl mx-auto my-12">
      <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
        {isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hotels.map((hotel, index) => (
          <RussiaHotelCard
            key={index}
            title={hotel.title}
            description={hotel.description}
            images={hotel.images}
            onBookNow={() => onBookNow(hotel)}
          />
        ))}
      </div>
    </div>
  );
}
