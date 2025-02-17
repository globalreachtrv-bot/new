
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelGrid } from "@/components/hotels/HotelGrid";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const MoscowOffers = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const handleBookNow = () => {
    toast.success(isEnglish ? "Booking request sent!" : "تم إرسال طلب الحجز!");
  };

  const content = {
    en: {
      title: "Moscow Tour Package",
      subtitle: "Discover the beauty of Russian landmarks",
      description: "Experience the magic of Moscow with our 10-day luxury tour package. Visit iconic landmarks, enjoy traditional Russian cuisine, and immerse yourself in the rich cultural heritage.",
      bookNow: "Book Now",
      hotels: [
        {
          title: "Moscow Marriott Royal Aurora Hotel",
          stars: 5,
          description: "Located in the heart of Moscow\nLuxury rooms with city views\nGourmet restaurants and spa facilities",
          price: "1,200 SAR/night",
          images: ["https://images.unsplash.com/photo-1470813740244-df37b8c1edcb"]
        },
        {
          title: "Ritz-Carlton Moscow",
          stars: 5,
          description: "Overlooking the Red Square\nRooftop terrace with panoramic views\nMichelin-starred restaurant",
          price: "1,500 SAR/night",
          images: ["https://images.unsplash.com/photo-1458668383970-8ddd3927deed"]
        },
        {
          title: "Four Seasons Hotel Moscow",
          stars: 5,
          description: "Historic building near Kremlin\nIndoor pool and luxury spa\nAuthentic Russian hospitality",
          price: "1,300 SAR/night",
          images: ["https://images.unsplash.com/photo-1472396961693-142e6e269027"]
        },
        {
          title: "Lotte Hotel Moscow",
          stars: 5,
          description: "Modern luxury in the city center\nJapanese and European restaurants\nPremium wellness center",
          price: "1,100 SAR/night",
          images: ["https://images.unsplash.com/photo-1513836279014-a89f7a76ae86"]
        },
        {
          title: "Ararat Park Hyatt Moscow",
          stars: 5,
          description: "Prime location near Bolshoi Theatre\nRooftop bar with city views\nAward-winning restaurants",
          price: "1,400 SAR/night",
          images: ["https://images.unsplash.com/photo-1482938289607-e9573fc25ebb"]
        }
      ]
    },
    ar: {
      title: "باقة جولة موسكو",
      subtitle: "اكتشف جمال المعالم الروسية",
      description: "استمتع بسحر موسكو مع باقتنا السياحية الفاخرة لمدة 10 أيام. قم بزيارة المعالم الشهيرة، وتذوق المأكولات الروسية التقليدية، وانغمس في التراث الثقافي الغني.",
      bookNow: "احجز الآن",
      hotels: [
        {
          title: "فندق ماريوت رويال أورورا موسكو",
          stars: 5,
          description: "يقع في قلب موسكو\nغرف فاخرة مع إطلالات على المدينة\nمطاعم راقية ومرافق سبا",
          price: "1,200 ريال/ليلة",
          images: ["https://images.unsplash.com/photo-1470813740244-df37b8c1edcb"]
        },
        {
          title: "ريتز كارلتون موسكو",
          stars: 5,
          description: "يطل على الساحة الحمراء\nتراس على السطح مع إطلالات بانورامية\nمطعم حائز على نجمة ميشلان",
          price: "1,500 ريال/ليلة",
          images: ["https://images.unsplash.com/photo-1458668383970-8ddd3927deed"]
        },
        {
          title: "فندق فور سيزونز موسكو",
          stars: 5,
          description: "مبنى تاريخي بالقرب من الكرملين\nحمام سباحة داخلي وسبا فاخر\nضيافة روسية أصيلة",
          price: "1,300 ريال/ليلة",
          images: ["https://images.unsplash.com/photo-1472396961693-142e6e269027"]
        },
        {
          title: "فندق لوت موسكو",
          stars: 5,
          description: "فخامة عصرية في وسط المدينة\nمطاعم يابانية وأوروبية\nمركز عافية متميز",
          price: "1,100 ريال/ليلة",
          images: ["https://images.unsplash.com/photo-1513836279014-a89f7a76ae86"]
        },
        {
          title: "أرارات بارك حياة موسكو",
          stars: 5,
          description: "موقع مميز بالقرب من مسرح البولشوي\nبار على السطح مع إطلالات على المدينة\nمطاعم حائزة على جوائز",
          price: "1,400 ريال/ليلة",
          images: ["https://images.unsplash.com/photo-1482938289607-e9573fc25ebb"]
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-gradient-to-r from-[#1A1F2C] to-[#9b87f5] text-white py-8 mb-8">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl font-bold font-tajawal mb-4">{text.title}</h1>
            <h2 className="text-2xl font-tajawal mb-4 text-[#D6BCFA]">{text.subtitle}</h2>
            <p className="text-lg font-tajawal leading-relaxed">{text.description}</p>
          </motion.div>
        </div>
      </div>
      
      <div className="container mx-auto px-4">
        <HotelGrid 
          hotels={text.hotels}
          onBookNow={handleBookNow}
          bookNowText={text.bookNow}
        />
      </div>
    </div>
  );
};

export default MoscowOffers;
