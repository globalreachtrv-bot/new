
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
          image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
        },
        {
          name: "Dusit Thani Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "16,760 SAR",
          image: "/lovable-uploads/4a2f141b-adc4-4353-9e74-8a71918d8fb2.png"
        },
        {
          name: "Emerald Maldives Resort",
          description: "5 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "24,500 SAR",
          image: "/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png"
        },
        {
          name: "Anantara Kihavah Villas",
          description: "5 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "28,300 SAR",
          image: "/lovable-uploads/97f8f00e-29ac-482c-8280-8f306d9d7eba.png"
        },
        {
          name: "Waldorf Astoria Maldives",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "32,200 SAR",
          image: "/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png"
        },
        {
          name: "Conrad Maldives",
          description: "5 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "26,750 SAR",
          image: "/lovable-uploads/9a3444c2-f6c4-4322-af4c-88f18f9c836d.png"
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
          image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
        },
        {
          name: "منتجع دوسيت ثاني المالديف",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "16,760 ريال",
          image: "/lovable-uploads/4a2f141b-adc4-4353-9e74-8a71918d8fb2.png"
        },
        {
          name: "منتجع إيمرالد المالديف",
          description: "5 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "24,500 ريال",
          image: "/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png"
        },
        {
          name: "أنانتارا كيهافا فيلاز",
          description: "5 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "28,300 ريال",
          image: "/lovable-uploads/97f8f00e-29ac-482c-8280-8f306d9d7eba.png"
        },
        {
          name: "والدورف أستوريا المالديف",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "32,200 ريال",
          image: "/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png"
        },
        {
          name: "كونراد المالديف",
          description: "5 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "26,750 ريال",
          image: "/lovable-uploads/9a3444c2-f6c4-4322-af4c-88f18f9c836d.png"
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
