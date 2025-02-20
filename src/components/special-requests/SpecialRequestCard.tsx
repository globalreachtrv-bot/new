
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface SpecialRequestCardProps {
  title: string;
  image: string;
  rating: number;
  reviews: number;
  location: string;
  features: string[];
  price: number;
  description: string;
}

export const SpecialRequestCard = ({
  title,
  image,
  rating,
  reviews,
  location,
  features,
  price,
  description
}: SpecialRequestCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-md overflow-hidden"
    >
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <img 
            src={image} 
            alt={title}
            className="h-48 w-full md:w-72 object-cover"
          />
        </div>
        <div className="p-6 flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold font-tajawal text-gray-900">
                {title}
              </h2>
              <p className="text-sm text-gray-500 font-tajawal">
                {location}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  {rating}
                </span>
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              </div>
              <p className="text-xs text-gray-500">
                {reviews} {isEnglish ? "reviews" : "تقييم"}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-gray-600 text-sm font-tajawal">
              {description}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {features.map((feature, index) => (
              <span 
                key={index}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded font-tajawal"
              >
                {feature}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-tajawal">
                {isEnglish ? "Average price per night" : "متوسط سعر الليلة"}
              </p>
              <p className="text-2xl font-bold text-[#ea384c] font-tajawal">
                SAR {price}
              </p>
            </div>
            <Button 
              className="bg-[#33C3F0] hover:bg-[#33C3F0]/90 text-white font-tajawal"
            >
              {isEnglish ? "Check Availability" : "تحقق من التوفر"}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
