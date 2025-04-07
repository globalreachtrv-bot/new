
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { MoscowHotelsGrid } from "@/components/moscow/MoscowHotelsGrid";
import { MaldivesBookingForm } from "@/components/maldives/MaldivesBookingForm";

const MaldivesOffer = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedResort, setSelectedResort] = useState<{ title: string; price: string } | null>(null);
  
  const content = {
    en: {
      title: "Maldives Honeymoon Dream",
      subtitle: "Choose your perfect honeymoon resort",
      resorts: [
        {
          title: "Hideaway Beach Resort & Spa",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "17,300 SAR",
          image: "/lovable-uploads/c1385ede-9428-4c38-b7cb-23d814f2c2f7.png",
          stars: 5
        }, 
        {
          title: "Hard Rock Hotel Maldives",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "23,380 SAR",
          image: "/lovable-uploads/20af4fcd-7538-4677-8e2e-723271097b57.png",
          stars: 5
        }, 
        {
          title: "Velassaru Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "19,400 SAR",
          image: "/lovable-uploads/cf57459c-11ee-4fd6-9f56-286ed9cd7a6f.png",
          stars: 5
        }, 
        {
          title: "Dusit Thani Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "16,760 SAR",
          image: "/lovable-uploads/6cc8b39a-3ab2-47a6-b99c-45ab487b1a88.png",
          stars: 5
        }, 
        {
          title: "Nooe Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "18,322 SAR",
          image: "/lovable-uploads/91e25250-1867-494b-9234-0c4702a03323.png",
          stars: 5
        }, 
        {
          title: "Joy Island Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,000 SAR",
          image: "/lovable-uploads/152b3018-6bc8-439c-a3a4-f209a349639d.png",
          stars: 5
        }, 
        {
          title: "Kandima Maldives Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,375 SAR",
          image: "/lovable-uploads/0316ccfe-3e1e-449e-9eb0-01aea4bdfe70.png",
          stars: 5
        }, 
        {
          title: "Madifushi Resort",
          description: "4 Nights\nSeaplane transport\nArrival and departure included\nOverwater villa\nAll meals included\nComplete honeymoon program",
          price: "20,525 SAR",
          image: "/lovable-uploads/642da53b-ac92-43d9-8b58-3e3aebf4fa1d.png",
          stars: 5
        },
        {
          title: "Pullman Maldives Maamutaa - VIP",
          description: "5 Nights\nSeaplane transport\nArrival and departure included\n6 Days\nAqua Villa\nUnderwater & overwater room\nAll-inclusive for two\nTaxes included",
          price: "53,250 SAR",
          image: "/lovable-uploads/9be3ef46-de87-4a6f-b1a8-f33f2a7fb5c5.png",
          stars: 5
        },
        {
          title: "The Ritz-Carlton Maldives - VIP",
          description: "5 Nights\nSeaplane transport\nArrival and departure included\n6 Days\nOverwater villa\nAll-inclusive for two\nTaxes included",
          price: "46,125 SAR",
          image: "/lovable-uploads/58cb9955-d527-4384-9c93-31347b04f9a9.png",
          stars: 5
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
          title: "منتجع وسبا هيداوي بيتش",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "17,300 ريال",
          image: "/lovable-uploads/c1385ede-9428-4c38-b7cb-23d814f2c2f7.png",
          stars: 5
        }, 
        {
          title: "منتجع هارد روك المالديف",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "23,380 ريال",
          image: "/lovable-uploads/20af4fcd-7538-4677-8e2e-723271097b57.png",
          stars: 5
        }, 
        {
          title: "منتجع فيلاسارو المالديف",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "19,400 ريال",
          image: "/lovable-uploads/cf57459c-11ee-4fd6-9f56-286ed9cd7a6f.png",
          stars: 5
        }, 
        {
          title: "منتجع دوسيت ثاني المالديف",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "16,760 ريال",
          image: "/lovable-uploads/6cc8b39a-3ab2-47a6-b99c-45ab487b1a88.png",
          stars: 5
        }, 
        {
          title: "منتجع Nooe Maldives",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "18,322 ريال",
          image: "/lovable-uploads/91e25250-1867-494b-9234-0c4702a03323.png",
          stars: 5
        }, 
        {
          title: "منتجع Joy Island",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,000 ريال",
          image: "/lovable-uploads/152b3018-6bc8-439c-a3a4-f209a349639d.png",
          stars: 5
        }, 
        {
          title: "منتجع Kandima Maldives",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,375 ريال",
          image: "/lovable-uploads/0316ccfe-3e1e-449e-9eb0-01aea4bdfe70.png",
          stars: 5
        }, 
        {
          title: "منتجع Madifushi Resort",
          description: "4 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\nفيلا مائية\nشامل جميع الوجبات\nبرنامج شهر عسل متكامل",
          price: "20,525 ريال",
          image: "/lovable-uploads/642da53b-ac92-43d9-8b58-3e3aebf4fa1d.png",
          stars: 5
        },
        {
          title: "منتجع Pullman Maldives Maamutaa - VIP",
          description: "5 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\n6 أيام\nAqua Villa\nغرفه تحت اماء + فوق الماء\nشامل كل شي لشخصين\nشامل الضريبة",
          price: "53,250 ريال",
          image: "/lovable-uploads/9be3ef46-de87-4a6f-b1a8-f33f2a7fb5c5.png",
          stars: 5
        },
        {
          title: "منتجع The Ritz-Carlton Maldives - VIP",
          description: "5 ليالي\nتوصيل بطائره مائية\nشامل الاستقبال والتوديع\n6 أيام\nفيلاا مائية\nشامل كل شي لشخصين\nشامل الضريبة",
          price: "46,125 ريال",
          image: "/lovable-uploads/58cb9955-d527-4384-9c93-31347b04f9a9.png",
          stars: 5
        }
      ],
      form: {
        success: "تم إرسال الطلب بنجاح!"
      }
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleResortSelect = (resort: { title: string; price: string }) => {
    setSelectedResort(resort);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl text-primary font-tajawal mb-6 py-0 my-[61px] font-bold">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal my-0">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto mb-16">
          <MoscowHotelsGrid 
            hotels={text.resorts}
            onHotelSelect={handleResortSelect}
            columns={4}
          />
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            id="booking-form" 
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <MaldivesBookingForm selectedResort={selectedResort} />
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default MaldivesOffer;
