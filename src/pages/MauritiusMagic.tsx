
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { MauritiusBookingForm } from "@/components/mauritius/MauritiusBookingForm";
import { Button } from "@/components/ui/button";

const MauritiusMagic = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedResort, setSelectedResort] = useState<{ title: string; price: string } | null>(null);

  const hotels = [
    {
      title: isEnglish ? "The Westin Turtle Bay Resort & Spa, Mauritius" : "منتجع وسبا ويستين تورتل باي، موريشيوس",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nDeluxe villa\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nفيلا ديلوكس\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/0dd61f57-6404-48a2-9fd8-de2ab0b8206a.png"],
      price: "6544"
    },
    {
      title: isEnglish ? "InterContinental Mauritius Resort" : "منتجع إنتركونتيننتال موريشيوس",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nLagoon suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على البحيرة\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/20fd4743-c7f5-4d76-a2df-d626d5567f7b.png"],
      price: "9294"
    },
    {
      title: isEnglish ? "Veranda Pointe aux Biches, Mauritius" : "فيراندا بوينت أوكس بيشيز، موريشيوس",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nOcean suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على المحيط\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/af6d62f8-5f14-4737-a244-ff22f63db702.png"],
      price: "5391"
    },
    {
      title: isEnglish ? "C Diamond Boutique Hotel & Resort" : "فندق ومنتجع سي دايموند بوتيك",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nOcean suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على المحيط\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/ec26ce6b-696c-42bc-af74-0bc8a17c871d.png"],
      price: "8399"
    },
    // New resort cards with the same details
    {
      title: isEnglish ? "Heritage Le Telfair Golf & Wellness Resort" : "منتجع هيريتاج لو تلفير للجولف والعافية",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nLagoon suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على البحيرة\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/5d38b7c0-301f-4a75-9c41-ad2d9b162ced.png"],
      price: "9294"
    },
    {
      title: isEnglish ? "Shangri-La Le Touessrok Resort & Spa" : "منتجع وسبا شانغريلا لو توسروك",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nLagoon suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على البحيرة\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/20fd4743-c7f5-4d76-a2df-d626d5567f7b.png"],
      price: "9294"
    },
    {
      title: isEnglish ? "The Westin Turtle Bay Resort & Spa, Mauritius" : "منتجع وسبا ويستن موريشيوس خليج السلاحف",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nLagoon suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على البحيرة\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/ea13b7a2-4644-4d0c-b647-af26b1e84ade.png"],
      price: "7793"
    },
    {
      title: isEnglish ? "Outrigger Mauritius Beach Resort" : "منتجع أوتريجر موريشيوس الشاطئي",
      stars: 5,
      description: isEnglish 
        ? "6 Nights\nArrival and departure included\nLagoon suite\nAll meals included\nComplete honeymoon program" 
        : "6 ليالي\nشامل الاستقبال والتوديع\nجناح يطل على البحيرة\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
      images: ["/lovable-uploads/033540c3-fe47-438c-9ac5-b8da17fbcd5a.png"],
      price: "5835"
    }
  ];

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedResort(hotel);
    
    // Scroll to booking form
    setTimeout(() => {
      const bookingForm = document.getElementById('booking-form');
      if (bookingForm) {
        bookingForm.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={hotels[0].images[0]}
          alt="Mauritius Hotels Banner"
          className="w-full h-full object-cover"
          onError={(e) => {
            console.error("Image failed to load:", e.currentTarget.src);
            e.currentTarget.src = "/placeholder.svg"; // Use placeholder if image fails to load
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Mauritius Magic: 7 Days of Paradise" : "سحر موريشيوس: 7 أيام من النعيم"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Experience the world's most beautiful islands" 
                : "استمتع بأجمل جزر العالم"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto mb-12">
          {hotels.map((hotel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="h-[180px] relative">
                <img 
                  src={hotel.images[0]}
                  alt={hotel.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    console.error("Hotel image failed to load:", hotel.title, e.currentTarget.src);
                    e.currentTarget.src = "/placeholder.svg"; // Use placeholder if image fails to load
                  }}
                />
                <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                  {[...Array(hotel.stars)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold font-tajawal text-gray-900 mb-2 line-clamp-1">
                  {hotel.title}
                </h3>
                
                <div className="space-y-1.5 flex-grow mt-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-3 h-3" />
                    <span className="text-xs font-tajawal">
                      {isEnglish ? "6 Nights" : "٦ ليالي"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <BedDouble className="w-3 h-3" />
                    <span className="text-xs font-tajawal">
                      {isEnglish ? "Deluxe Room" : "غرفة ديلوكس"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Coffee className="w-3 h-3" />
                    <span className="text-xs font-tajawal">
                      {isEnglish ? "All meals included" : "شامل جميع الوجبات"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Receipt className="w-3 h-3" />
                    <span className="text-xs font-tajawal">
                      {isEnglish ? "Tax Included" : "شامل الضريبة"}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <p className="text-[#ea384c] font-bold font-tajawal text-xl">
                    {hotel.price} {isEnglish ? "SAR" : "ريال"}
                  </p>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      onClick={() => handleBookNow({ title: hotel.title, price: hotel.price })}
                      variant="outline" 
                      size="sm" 
                      className="font-tajawal bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent hover:from-purple-600 hover:to-pink-600 hover:text-white"
                    >
                      {isEnglish ? "Book Now" : "احجز الآن"}
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <MauritiusBookingForm selectedResort={selectedResort} />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default MauritiusMagic;
