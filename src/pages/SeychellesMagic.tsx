
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, CheckCircle, MapPin } from "lucide-react";
import { SeychellesBookingForm } from "@/components/seychelles/SeychellesBookingForm";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const SeychellesMagic = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedResort, setSelectedResort] = useState<{ title: string; price: string } | null>(null);

  const hotels = [
    {
      title: isEnglish ? "Savoy Seychelles Resort & Spa Beau Vallon" : "منتجع وسبا سافوي سيشيل في بو فالون",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nPrivate villa with pool\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nفيلا خاصة مع مسبح\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/f67881a0-746e-4d9b-bd93-bb91c20df775.png"],
      price: "29749"
    },
    {
      title: isEnglish ? "Kempinski Seychelles" : "كيمبينسكي سيشيل",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nOcean view villa\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nفيلا تطل على المحيط\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/55355d79-c137-42be-aebd-1a16e0982f28.png"],
      price: "18708"
    },
    {
      title: isEnglish ? "Hilton Seychelles Northolme" : "هيلتون سيشيل نورثولم",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nColonial villa\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nفيلا على الطراز الاستعماري\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/dae99244-1288-46d1-bb02-d081fd963cc9.png"],
      price: "22173"
    }
  ];

  const handleBookNow = (resort: { title: string; price: string }) => {
    setSelectedResort(resort);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <motion.img 
          src="/lovable-uploads/f67881a0-746e-4d9b-bd93-bb91c20df775.png"
          alt="Seychelles Hotels Banner"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Seychelles Wonder: 8 Days" : "روعة السيشل: 8 أيام"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Dream archipelago in the Indian Ocean" 
                : "أرخبيل الأحلام في المحيط الهندي"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-12">
          {hotels.map((hotel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Card className="h-full overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300 bg-white/95 backdrop-blur-sm border-opacity-50">
                <div className="relative h-52 overflow-hidden group">
                  <img
                    src={hotel.images[0]}
                    alt={hotel.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700"
                  />
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center shadow-md">
                    {Array.from({ length: hotel.stars }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm rounded-full py-1 px-2 flex items-center text-xs text-gray-700 shadow-md">
                    <MapPin className="w-3 h-3 mr-1 text-accent" />
                    <span className="font-tajawal">{isEnglish ? "Seychelles" : "سيشيل"}</span>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-tajawal">{hotel.title}</CardTitle>
                  <CardDescription className="text-sm font-tajawal line-clamp-2">
                    {hotel.description.split('\n')[0]}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-grow pb-2">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2 text-accent/80" />
                      <span className="font-tajawal">{isEnglish ? "6 Days" : "٦ أيام"}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <BedDouble className="w-4 h-4 mr-2 text-accent/80" />
                      <span className="font-tajawal">{isEnglish ? "Luxury Villa" : "فيلا فاخرة"}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Coffee className="w-4 h-4 mr-2 text-accent/80" />
                      <span className="font-tajawal">{isEnglish ? "All Inclusive" : "إقامة شاملة"}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 mr-2 text-accent/80" />
                      <span className="font-tajawal">{isEnglish ? "Transfers Included" : "شامل التنقلات"}</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="pt-2 border-t mt-auto">
                  <div className="w-full flex justify-between items-center">
                    <div className="text-xl font-bold text-primary font-tajawal">
                      {hotel.price} <span className="text-sm font-normal">{isEnglish ? "SAR" : "ريال"}</span>
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        onClick={() => handleBookNow(hotel)}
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
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <SeychellesBookingForm selectedResort={selectedResort} />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default SeychellesMagic;
