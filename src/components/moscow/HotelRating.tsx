
import { Star } from "lucide-react";

interface HotelRatingProps {
  stars: number;
}

export const HotelRating = ({ stars }: HotelRatingProps) => {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(stars)].map((_, i) => (
        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
};
