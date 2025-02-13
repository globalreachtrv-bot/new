
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, Calendar, MapPin, BedDouble } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../App";

const ParisOffer = () => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      hotelName: "Warwick Paris",
      location: "Near Champs-Élysées",
      description: "Luxurious room with stunning city views, including daily breakfast buffet. Modern amenities and elegant decor create a perfect romantic atmosphere in the heart of Paris.",
      nights: "6 Nights",
      days: "7 Days",
      book: "Book Now",
      back: "Back to Offers"
    },
    ar: {
      hotelName: "واريك باريس",
      location: "قريب من الشانزليزيه",
      description: "غرفة فاخرة مع إطلالات خلابة على المدينة، تشمل بوفيه إفطار يومي. مرافق عصرية وديكور أنيق يخلق أجواءً رومانسية مثالية في قلب باريس.",
      nights: "٦ ليالي",
      days: "٧ أيام",
      book: "احجز الآن",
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
                src="https://images.unsplash.com/photo-1431274172761-fca41d930114"
                alt="Warwick Paris"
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
                    {isEnglish ? "Deluxe Room with Breakfast" : "غرفة ديلوكس مع إفطار"}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 font-tajawal text-lg leading-relaxed mb-8">
                {text.description}
              </p>

              <Button 
                onClick={() => navigate('/contact')}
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

export default ParisOffer;
