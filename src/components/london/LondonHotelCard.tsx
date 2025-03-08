
import React, { useContext } from "react";
import { motion } from "framer-motion";
import { Star, Clock, Bed, Coffee, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LondonHotel } from "@/data/london";
import { LanguageContext } from "../../App";

interface LondonHotelCardProps extends LondonHotel {
  index: number;
  onBookNow?: (hotel: { title: string; price: string }) => void;
}

export const LondonHotelCard = ({
  title,
  description,
  image,
  price,
  stars,
  index,
  onBookNow,
}: LondonHotelCardProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  const handleBookNow = () => {
    if (onBookNow) {
      onBookNow({ title, price });
    }
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={variants}
    >
      <Card className="h-full overflow-hidden flex flex-col">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
          />
          <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
            {Array.from({ length: stars }).map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>

        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-tajawal">{title}</CardTitle>
          <CardDescription className="text-sm font-tajawal line-clamp-2">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-grow pb-2">
          <div className="flex flex-col gap-2">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2" />
              <span className="font-tajawal">{isEnglish ? "7 Days" : "٧ أيام"}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Bed className="w-4 h-4 mr-2" />
              <span className="font-tajawal">{isEnglish ? "Luxury Room" : "غرفة فاخرة"}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Coffee className="w-4 h-4 mr-2" />
              <span className="font-tajawal">{isEnglish ? "Free Breakfast" : "إفطار مجاني"}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 mr-2" />
              <span className="font-tajawal">{isEnglish ? "Tax Included" : "شامل الضريبة"}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-2 border-t mt-auto">
          <div className="w-full flex justify-between items-center">
            <div className="text-xl font-bold text-primary font-tajawal">
              {price} <span className="text-sm font-normal">{isEnglish ? "SAR" : "ريال"}</span>
            </div>
            <Button variant="outline" size="sm" className="font-tajawal" onClick={handleBookNow}>
              {isEnglish ? "Book Now" : "احجز الآن"}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
