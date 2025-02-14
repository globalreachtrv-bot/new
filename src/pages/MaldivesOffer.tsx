
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const MaldivesOffer = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Maldives Honeymoon Dream",
      subtitle: "Choose your perfect honeymoon resort",
      bookNow: "Book Now",
      resorts: [
        {
          name: "Nooe Maldives Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png"
        },
        {
          name: "Joy Island Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
        },
        {
          name: "Kandima Maldives Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
        },
        {
          name: "Madifushi Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png"
        }
      ]
    },
    ar: {
      title: "حلم شهر العسل في المالديف",
      subtitle: "اختر منتجعك المثالي لشهر العسل",
      bookNow: "احجز الآن",
      resorts: [
        {
          name: "منتجع Nooe Maldives",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          image: "/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png",
          price: "14,000 ريال"
        },
        {
          name: "منتجع Joy Island",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "14,000 ريال",
          image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
        },
        {
          name: "منتجع Kandima Maldives",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "14,000 ريال",
          image: "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
        },
        {
          name: "منتجع Madifushi Resort",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "14,000 ريال",
          image: "/lovable-uploads/81a54cd0-79fb-48e7-8a8c-1195a4bae151.png"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-tajawal mb-6">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {text.resorts.map((resort, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={resort.image} 
                    alt={resort.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-3">
                  <h3 className="text-lg font-bold font-tajawal">
                    {resort.name}
                  </h3>
                  <p className="text-sm text-gray-600 font-tajawal whitespace-pre-line">
                    {resort.description}
                  </p>
                  <div className="pt-2">
                    <p className="text-[#ea384c] font-bold font-tajawal text-lg mb-2">
                      {resort.price}
                    </p>
                    <Button
                      onClick={() => navigate('/contact')}
                      className="w-full bg-accent hover:bg-accent/90 text-white"
                    >
                      {text.bookNow}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default MaldivesOffer;
