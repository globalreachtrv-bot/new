
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/cairo/PageBanner";
import { BookingFormSection } from "@/components/cairo/BookingFormSection";
import { motion } from "framer-motion";
import { getMakkahHotels } from "@/data/makkah/hotelData";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, MapPin } from "lucide-react";

const MakkahHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);
  const hotels = getMakkahHotels(isEnglish);

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const title = isEnglish ? "Makkah & Madinah Hotels" : "فنادق مكة و المدينة";
  const subtitle = isEnglish 
    ? "Luxury Hotels and Accommodations near the Holy Mosques"
    : "فنادق ومساكن فاخرة بالقرب من الحرمين الشريفين";

  return (
    <Layout>
      <PageBanner 
        title={title}
        subtitle={subtitle}
        imageUrl="/lovable-uploads/d4b55e14-75ea-4967-aa62-40d520deb5ae.png"
      />

      <div className="container mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {hotels.map((hotel, index) => (
            <motion.div 
              key={hotel.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="h-full"
            >
              <Card className="overflow-hidden h-full flex flex-col shadow-lg border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={hotel.image} 
                    alt={hotel.title} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-emerald-600 font-bold text-sm">
                    {hotel.price}
                  </div>
                </div>
                
                <CardContent className="p-6 flex-grow">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{hotel.title}</h3>
                  
                  <div className="flex mb-3">
                    {Array(hotel.rating).fill(0).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  
                  <div className="flex items-center mb-4 text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">
                      {isEnglish 
                        ? (hotel.id.startsWith('makkah') ? "Makkah" : "Madinah") + ", Saudi Arabia" 
                        : (hotel.id.startsWith('makkah') ? "مكة المكرمة" : "المدينة المنورة") + "، المملكة العربية السعودية"}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{hotel.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {hotel.features.slice(0, 3).map((feature, i) => (
                      <span key={i} className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="p-6 border-t">
                  <Button 
                    onClick={() => handleBookNow(hotel)}
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-600 hover:to-teal-500"
                  >
                    {isEnglish ? "Book Now" : "احجز الآن"}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        
        <BookingFormSection 
          selectedHotel={selectedHotel}
          title={isEnglish ? "Book Your Holy Stay" : "احجز إقامتك المقدسة"}
        />
      </div>
    </Layout>
  );
};

export default MakkahHotels;
