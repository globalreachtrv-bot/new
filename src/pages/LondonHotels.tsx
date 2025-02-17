
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, Calendar, MapPin, BedDouble, Coffee, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../App";

const LondonHotels = () => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "London Pleasure",
      back: "Back",
      hotels: [
        {
          name: "The Savoy London",
          stars: 5,
          location: "Strand, London",
          description: "Experience luxury at its finest in the heart of London with stunning Thames views.",
          price: "4,500 SAR",
          nights: "5 Nights",
          days: "6 Days",
          amenities: {
            room: "Deluxe Room",
            breakfast: "Breakfast Included",
            tax: "Tax Included"
          }
        },
        {
          name: "The Ritz London",
          stars: 5,
          location: "Piccadilly, London",
          description: "Classic elegance in London's most prestigious location with impeccable service.",
          price: "5,200 SAR",
          nights: "5 Nights",
          days: "6 Days",
          amenities: {
            room: "Superior Room",
            breakfast: "Breakfast Included",
            tax: "Tax Included"
          }
        }
      ]
    },
    ar: {
      title: "متعة لندن",
      back: "رجوع",
      hotels: [
        {
          name: "ذا سافوي لندن",
          stars: 5,
          location: "ستراند، لندن",
          description: "استمتع بأرقى مستويات الفخامة في قلب لندن مع إطلالات خلابة على نهر التايمز.",
          price: "4,500 ريال",
          nights: "٥ ليالي",
          days: "٦ أيام",
          amenities: {
            room: "غرفة ديلوكس",
            breakfast: "شامل الفطار",
            tax: "شامل الضريبة"
          }
        },
        {
          name: "ذا ريتز لندن",
          stars: 5,
          location: "بيكاديلي، لندن",
          description: "أناقة كلاسيكية في أرقى مواقع لندن مع خدمة لا تشوبها شائبة.",
          price: "5,200 ريال",
          nights: "٥ ليالي",
          days: "٦ أيام",
          amenities: {
            room: "غرفة سوبيريور",
            breakfast: "شامل الفطار",
            tax: "شامل الضريبة"
          }
        }
      ]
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
          <div className="text-center mb-8">
            <h1 className="text-4xl font-tajawal font-bold text-primary">
              {text.title}
            </h1>
          </div>

          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            {text.back}
          </Button>

          <div className="grid md:grid-cols-2 gap-6">
            {text.hotels.map((hotel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col h-full"
              >
                <div className="h-[300px] overflow-hidden">
                  <img 
                    src={index === 0 ? "/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png" : "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <h2 className="text-2xl font-tajawal font-bold">
                      {hotel.name}
                    </h2>
                    <div className="flex items-center gap-1">
                      {[...Array(hotel.stars)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <MapPin className="w-5 h-5" />
                    <span className="font-tajawal">{hotel.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Calendar className="w-5 h-5" />
                    <span className="font-tajawal">{hotel.nights} / {hotel.days}</span>
                  </div>

                  <p className="text-gray-600 font-tajawal text-lg leading-relaxed mb-8">
                    {hotel.description}
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-2 text-gray-600">
                      <BedDouble className="w-5 h-5" />
                      <span className="font-tajawal">{hotel.amenities.room}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Coffee className="w-5 h-5" />
                      <span className="font-tajawal">{hotel.amenities.breakfast}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Receipt className="w-5 h-5" />
                      <span className="font-tajawal">{hotel.amenities.tax}</span>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <div className="mb-8">
                      <p className="text-[#ea384c] font-tajawal text-3xl font-bold">
                        {hotel.price}
                      </p>
                    </div>

                    <Button 
                      onClick={() => navigate('/contact')}
                      className="w-full py-6 text-lg font-tajawal"
                    >
                      {isEnglish ? "Book Now" : "احجز الآن"}
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default LondonHotels;
