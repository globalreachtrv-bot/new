
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, Calendar, MapPin, BedDouble } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../App";

const LondonOffer = () => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      hotelName: "The Savoy London",
      location: "The Strand, Central London",
      description: "Experience luxury at its finest in the heart of London. This iconic hotel offers elegant rooms with Thames views, world-class dining, and exceptional service. Perfect for an unforgettable city break.",
      nights: "5 Nights",
      days: "6 Days",
      book: "View London Hotels",
      back: "Back to Offers"
    },
    ar: {
      hotelName: "ذا سافوي لندن",
      location: "ذا ستراند، وسط لندن",
      description: "استمتع بأرقى مستويات الفخامة في قلب لندن. يقدم هذا الفندق الأيقوني غرفاً أنيقة مع إطلالات على نهر التايمز، ومطاعم عالمية المستوى، وخدمة استثنائية. مثالي لعطلة لا تُنسى في المدينة.",
      nights: "٥ ليالي",
      days: "٦ أيام",
      book: "عرض فنادق لندن",
      back: "عودة إلى العروض"
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-6"
          >
            {text.back}
          </Button>

          <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
            <div className="h-[400px] overflow-hidden">
              <img 
                src="/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png"
                alt="The Savoy London"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <h1 className="text-3xl font-tajawal font-bold">
                  {text.hotelName}
                </h1>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5" />
                  <span className="font-tajawal">{text.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-5 h-5" />
                  <span className="font-tajawal">{text.nights} / {text.days}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <BedDouble className="w-5 h-5" />
                  <span className="font-tajawal">
                    {isEnglish ? "Luxury Room with River View" : "غرفة فاخرة مع إطلالة على النهر"}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 font-tajawal text-lg leading-relaxed mb-8">
                {text.description}
              </p>

              <Button 
                onClick={() => navigate('/london-hotels')}
                className="w-full py-6 text-lg font-tajawal"
              >
                {text.book}
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default LondonOffer;
