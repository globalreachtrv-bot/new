
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, Calendar, BedDouble, Coffee, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const LondonTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const handleBookNow = () => {
    toast.success(isEnglish ? "Booking request sent!" : "تم إرسال طلب الحجز!");
    navigate('/contact');
  };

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

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: 'url(/lovable-uploads/3cd0947e-9599-49e4-9bce-d062801a006b.png)',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backgroundBlendMode: 'overlay'
      }}
    >
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-tajawal font-bold text-primary mb-6">
              {text.title}
            </h1>
            <p className="text-lg text-gray-700 font-tajawal leading-relaxed max-w-4xl mx-auto">
              {text.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {text.hotels.map((hotel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="h-[150px] overflow-hidden">
                  <img 
                    src={hotel.images[0]}
                    alt={hotel.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <div className="flex flex-wrap items-center gap-1 mb-2">
                    <h2 className="text-base font-tajawal font-bold text-primary">
                      {hotel.title}
                    </h2>
                    <div className="flex items-center gap-0.5">
                      {[...Array(hotel.stars)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-600 font-tajawal text-xs mb-3 line-clamp-3">
                    {hotel.description}
                  </p>

                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span className="text-xs font-tajawal">7 Days</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <BedDouble className="w-3 h-3" />
                      <span className="text-xs font-tajawal">Luxury Room</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Coffee className="w-3 h-3" />
                      <span className="text-xs font-tajawal">Breakfast Included</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Receipt className="w-3 h-3" />
                      <span className="text-xs font-tajawal">Tax Included</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-[#ea384c] font-tajawal text-lg font-bold">
                      {hotel.price}
                    </p>
                  </div>

                  <Button 
                    onClick={handleBookNow}
                    className="w-full py-1.5 text-xs font-tajawal"
                  >
                    {isEnglish ? "Book Now" : "احجز الآن"}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default LondonTour;
