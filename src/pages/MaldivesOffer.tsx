
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Card } from "@/components/ui/card";

const MaldivesOffer = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Maldives Honeymoon Dream",
      subtitle: "Choose your perfect honeymoon resort",
      resorts: [
        {
          name: "Nooe Maldives Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
        },
        {
          name: "Joy Island Resort",
          description: "4 Nights\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "14,000 SAR",
          image: "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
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
      resorts: [
        {
          name: "منتجع Nooe Maldives",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "14,000 ريال",
          image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
        },
        {
          name: "منتجع Joy Island",
          description: "4 ليالي\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "14,000 ريال",
          image: "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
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
      
      <main className="container mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-tajawal mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {text.resorts.map((resort, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={resort.image} 
                    alt={resort.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold font-tajawal mb-4">
                    {resort.name}
                  </h3>
                  <p className="text-gray-600 font-tajawal whitespace-pre-line mb-4">
                    {resort.description}
                  </p>
                  <p className="text-[#ea384c] font-bold font-tajawal text-xl">
                    {resort.price}
                  </p>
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
