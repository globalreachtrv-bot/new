
import React, { useContext } from "react";
import { motion } from "framer-motion";
import { Star, Clock, Bed, Coffee, CheckCircle, MapPin } from "lucide-react";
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
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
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
      viewport={{ once: true, margin: "-50px" }}
      variants={cardVariants}
    >
      <Card className="h-full overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300 bg-white/95 backdrop-blur-sm border-opacity-50">
        <div className="relative h-52 overflow-hidden group">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700"
            onError={(e) => {
              e.currentTarget.src = "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png";
            }}
          />
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center shadow-md">
            {Array.from({ length: stars }).map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm rounded-full py-1 px-2 flex items-center text-xs text-gray-700 shadow-md">
            <MapPin className="w-3 h-3 mr-1 text-accent" />
            <span className="font-tajawal">{isEnglish ? "London" : "لندن"}</span>
          </div>
        </div>

        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-tajawal">{title}</CardTitle>
          <CardDescription className="text-sm font-tajawal line-clamp-2">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-grow pb-2 flex flex-col">
          <div className="flex flex-col gap-2 flex-grow">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2 text-accent/80" />
              <span className="font-tajawal">{isEnglish ? "7 Days" : "٧ أيام"}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Bed className="w-4 h-4 mr-2 text-accent/80" />
              <span className="font-tajawal">{isEnglish ? "Luxury Room" : "غرفة فاخرة"}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Coffee className="w-4 h-4 mr-2 text-accent/80" />
              <span className="font-tajawal">{isEnglish ? "Free Breakfast" : "إفطار مجاني"}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 mr-2 text-accent/80" />
              <span className="font-tajawal">{isEnglish ? "Tax Included" : "شامل الضريبة"}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-2 border-t mt-auto">
          <div className="w-full flex justify-between items-center">
            <div className="text-xl font-bold text-primary font-tajawal">
              {price} <span className="text-sm font-normal">{isEnglish ? "SAR" : "ريال"}</span>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={handleBookNow}
                variant="outline" 
                size="sm" 
                className="font-tajawal bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent hover:from-purple-600 hover:to-pink-600 hover:text-white"
              >
                {isEnglish ? "Book Now" : "احجز الآن"}
              </Button>
            </motion.div>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
