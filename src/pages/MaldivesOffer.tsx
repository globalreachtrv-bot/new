
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Card } from "@/components/ui/card";
import { MaldivesBookingForm } from "@/components/maldives/MaldivesBookingForm";

const MaldivesOffer = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Maldives Honeymoon Dream",
      subtitle: "Choose your perfect honeymoon resort",
      resorts: [
        {
          name: "Hideaway Beach Resort & Spa",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "17,300 SAR",
          image: "/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png"
        },
        {
          name: "Hard Rock Hotel Maldives",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "23,380 SAR",
          image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
        },
        {
          name: "Velassaru Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "19,400 SAR",
          image: "/lovable-uploads/cf57459c-11ee-4fd6-9f56-286ed9cd7a6f.png"
        },
        {
          name: "Dusit Thani Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "16,760 SAR",
          image: "/lovable-uploads/6cc8b39a-3ab2-47a6-b99c-45ab487b1a88.png"
        },
        {
          name: "Nooe Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "18,322 SAR",
          image: "/lovable-uploads/91e25250-1867-494b-9234-0c4702a03323.png"
        },
        {
          name: "Joy Island Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,000 SAR",
          image: "/lovable-uploads/152b3018-6bc8-439c-a3a4-f209a349639d.png"
        },
        {
          name: "Kandima Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,375 SAR",
          image: "/lovable-uploads/0316ccfe-3e1e-449e-9eb0-01aea4bdfe70.png"
        },
        {
          name: "Madifushi Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,525 SAR",
          image: "/lovable-uploads/642da53b-ac92-43d9-8b58-3e3aebf4fa1d.png"
        }
      ],
      form: {
        success: "Request sent successfully!"
      }
    },
    ar: {
      title: "حلم شهر العسل في المالديف",
      subtitle: "اختر منتجعك المثالي لشهر العسل",
      resorts: [
        {
          name: "منتجع وسبا هيداوي بيتش",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "17,300 ريال",
          image: "/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png"
        },
        {
          name: "منتجع هارد روك المالديف",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "23,380 ريال",
          image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
        },
        {
          name: "منتجع فيلاسارو المالديف",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "19,400 ريال",
          image: "/lovable-uploads/cf57459c-11ee-4fd6-9f56-286ed9cd7a6f.png"
        },
        {
          name: "منتجع دوسيت ثاني المالديف",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "16,760 ريال",
          image: "/lovable-uploads/6cc8b39a-3ab2-47a6-b99c-45ab487b1a88.png"
        },
        {
          name: "منتجع Nooe Maldives",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "18,322 ريال",
          image: "/lovable-uploads/91e25250-1867-494b-9234-0c4702a03323.png"
        },
        {
          name: "منتجع Joy Island",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,000 ريال",
          image: "/lovable-uploads/152b3018-6bc8-439c-a3a4-f209a349639d.png"
        },
        {
          name: "منتجع Kandima Maldives",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,375 ريال",
          image: "/lovable-uploads/0316ccfe-3e1e-449e-9eb0-01aea4bdfe70.png"
        },
        {
          name: "منتجع Madifushi Resort",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,525 ريال",
          image: "/lovable-uploads/642da53b-ac92-43d9-8b58-3e3aebf4fa1d.png"
        }
      ],
      form: {
        success: "تم إرسال الطلب بنجاح!"
      }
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {text.resorts.map((resort, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow h-full">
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
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            id="booking-form"
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <MaldivesBookingForm />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default MaldivesOffer;

