
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface HotelCardProps {
  title: string;
  stars: number;
  description: string;
  images: string[];
  index: number;
}

export const HotelCard = ({ title, stars, description, images, index }: HotelCardProps) => {
  const [imageSrc, setImageSrc] = useState(images[0]);
  
  const renderStars = () => {
    return Array(stars)
      .fill(0)
      .map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ));
  };

  return (
    <Card className="h-full overflow-hidden bg-white/5 backdrop-blur-lg border border-white/10 hover:border-white/20 transition-all group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={imageSrc}
          alt={title}
          onError={() => setImageSrc("/placeholder.svg")}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 
            className="text-lg font-medium text-white font-tajawal"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <div className="flex">{renderStars()}</div>
        </div>
        <p className="text-white/80 whitespace-pre-line text-sm font-tajawal">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};
