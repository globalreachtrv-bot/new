
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { HotelGrid } from "@/components/hotels/HotelGrid";
import { PromotionalBanner } from "@/components/announcements/PromotionalBanner";
import { useNavigate } from "react-router-dom";

const LondonTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "London Joy - 7 Days",
      subtitle: "Luxury Stays in the Heart of the City of Fog",
      promotionalText: "Special Offers | Luxury Hotels | Central London Locations | Tourist Guide Available | Book Now and Save 15%",
      bookNow: "Book Now",
      hotels: [
        {
          title: "The Savoy Hotel",
          stars: 5,
          description: "Iconic 5-star hotel\nLocated on the River Thames\nClose to Covent Garden\nLuxury rooms and suites\nPrice includes:\n- 7 Days accommodation\n- Breakfast buffet\n- Airport transfers\n- City tour",
          price: "12,000 SAR",
          images: [
            "/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png",
            "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
          ]
        },
        {
          title: "The Ritz London",
          stars: 5,
          description: "Prestigious 5-star hotel\nPrime location in Piccadilly\nMichelin-starred dining\nElegant rooms and suites\nPrice includes:\n- 7 Days accommodation\n- Breakfast & dinner\n- Airport transfers\n- London Eye tickets",
          price: "15,000 SAR",
          images: [
            "/lovable-uploads/628b7be9-f599-450d-867f-a98f177842e5.png",
            "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
          ]
        },
        {
          title: "Shangri-La The Shard",
          stars: 5,
          description: "Modern luxury hotel\nLocated in iconic Shard building\nStunning city views\nInfinity pool on level 52\nPrice includes:\n- 7 Days accommodation\n- Breakfast buffet\n- Spa access\n- Tower Bridge tour",
          price: "13,500 SAR",
          images: [
            "/lovable-uploads/95472127-29a4-4561-97bd-2b160d70a083.png",
            "/lovable-uploads/274ede50-29ee-4c7a-a8a6-76e180fda31b.png"
          ]
        },
        {
          title: "Mandarin Oriental Hyde Park",
          stars: 5,
          description: "Elegant 5-star hotel\nOverlooking Hyde Park\nWorld-class spa\nFine dining restaurants\nPrice includes:\n- 7 Days accommodation\n- Full board\n- Airport VIP service\n- Shopping tour guide",
          price: "14,000 SAR",
          images: [
            "/lovable-uploads/73d36c32-da11-47de-aee6-c79f0015578e.png",
            "/lovable-uploads/75d3615f-19af-4a6a-8264-eb7f320a6c56.png"
          ]
        }
      ]
    },
    ar: {
      title: "متعة لندن - 7 أيام",
      subtitle: "إقامات فاخرة في قلب مدينة الضباب",
      promotionalText: "عروض خاصة | فنادق فاخرة | مواقع مميزة في وسط لندن | مرشد سياحي متوفر | احجز الآن ووفر 15%",
      bookNow: "احجز الآن",
      hotels: [
        {
          title: "فندق سافوي",
          stars: 5,
          description: "فندق 5 نجوم أيقوني\nيقع على نهر التايمز\nقريب من كوفنت غاردن\nغرف وأجنحة فاخرة\nالسعر يشمل:\n- إقامة 7 أيام\n- بوفيه إفطار\n- توصيل من وإلى المطار\n- جولة في المدينة",
          price: "12,000 ريال",
          images: [
            "/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png",
            "/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
          ]
        },
        {
          title: "فندق ريتز لندن",
          stars: 5,
          description: "فندق 5 نجوم مرموق\nموقع متميز في بيكاديلي\nمطعم حائز على نجمة ميشلان\nغرف وأجنحة أنيقة\nالسعر يشمل:\n- إقامة 7 أيام\n- إفطار وعشاء\n- توصيل من وإلى المطار\n- تذاكر عين لندن",
          price: "15,000 ريال",
          images: [
            "/lovable-uploads/628b7be9-f599-450d-867f-a98f177842e5.png",
            "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
          ]
        },
        {
          title: "شانغريلا ذا شارد",
          stars: 5,
          description: "فندق فاخر عصري\nيقع في مبنى الشارد الشهير\nإطلالات خلابة على المدينة\nمسبح لا نهائي في الطابق 52\nالسعر يشمل:\n- إقامة 7 أيام\n- بوفيه إفطار\n- دخول السبا\n- جولة برج تاور بريدج",
          price: "13,500 ريال",
          images: [
            "/lovable-uploads/95472127-29a4-4561-97bd-2b160d70a083.png",
            "/lovable-uploads/274ede50-29ee-4c7a-a8a6-76e180fda31b.png"
          ]
        },
        {
          title: "ماندارين أورينتال هايد بارك",
          stars: 5,
          description: "فندق 5 نجوم أنيق\nيطل على هايد بارك\nسبا عالمي المستوى\nمطاعم راقية\nالسعر يشمل:\n- إقامة 7 أيام\n- إقامة كاملة\n- خدمة VIP في المطار\n- مرشد جولات تسوق",
          price: "14,000 ريال",
          images: [
            "/lovable-uploads/73d36c32-da11-47de-aee6-c79f0015578e.png",
            "/lovable-uploads/75d3615f-19af-4a6a-8264-eb7f320a6c56.png"
          ]
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleBookNow = () => {
    navigate('/contact');
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: 'url(/lovable-uploads/3cd0947e-9599-49e4-9bce-d062801a006b.png)',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backgroundBlendMode: 'overlay'
      }}
    >
      <PromotionalBanner text={text.promotionalText} />
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-tajawal mb-4">
            {text.title}
          </h1>
          <p className="text-lg md:text-xl text-gray-700 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <HotelGrid 
          hotels={text.hotels}
          onBookNow={handleBookNow}
          bookNowText={text.bookNow}
        />
      </main>
    </div>
  );
};

export default LondonTour;
