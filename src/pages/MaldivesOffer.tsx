
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Card } from "@/components/ui/card";
import { DollarSign } from "lucide-react";
import { MaldivesBookingForm } from "@/components/maldives/MaldivesBookingForm";

const MaldivesOffer = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Maldives Honeymoon Dream",
      subtitle: "Choose your perfect honeymoon resort",
      resorts: [
        {
          name: "Nooe Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "18,322",
          image: "/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png"
        },
        {
          name: "Joy Island Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,000",
          image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
        },
        {
          name: "Kandima Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,375",
          image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
        },
        {
          name: "Madifushi Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,525",
          image: "/lovable-uploads/4a2f141b-adc4-4353-9e74-8a71918d8fb2.png"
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
          name: "منتجع Nooe Maldives",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          image: "/lovable-uploads/85409ac3-8fc8-4fa8-8075-3f854a85572c.png",
          price: "18,322"
        },
        {
          name: "منتجع Joy Island",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,000",
          image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
        },
        {
          name: "منتجع Kandima Maldives",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,375",
          image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
        },
        {
          name: "منتجع Madifushi Resort",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,525",
          image: "/lovable-uploads/4a2f141b-adc4-4353-9e74-8a71918d8fb2.png"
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
                  <div className="pt-2 flex items-center">
                    <p className="text-[#ea384c] font-bold font-tajawal text-lg">
                      {resort.price}
                    </p>
                    <DollarSign className="h-5 w-5 text-green-500 ml-1" />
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
