
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Star, Coffee, BedDouble, Receipt, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const LondonOffer = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "London Joy",
      hotels: [
        {
          name: "The Savoy London",
          image: "/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png",
          stars: 5,
          features: [
            { icon: BedDouble, text: "Double Room for Two" },
            { icon: Coffee, text: "Breakfast Included" },
            { icon: Receipt, text: "Tax Included" },
            { icon: CalendarDays, text: "7 Days / 8 Nights" }
          ],
          price: "7,800 SAR"
        },
        {
          name: "The Ritz London",
          image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png",
          stars: 5,
          features: [
            { icon: BedDouble, text: "Double Room for Two" },
            { icon: Coffee, text: "Breakfast Included" },
            { icon: Receipt, text: "Tax Included" },
            { icon: CalendarDays, text: "7 Days / 8 Nights" }
          ],
          price: "7,800 SAR"
        },
        {
          name: "Mandarin Oriental Hyde Park",
          image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
          stars: 5,
          features: [
            { icon: BedDouble, text: "Double Room for Two" },
            { icon: Coffee, text: "Breakfast Included" },
            { icon: Receipt, text: "Tax Included" },
            { icon: CalendarDays, text: "7 Days / 8 Nights" }
          ],
          price: "7,800 SAR"
        }
      ],
      bookNow: "View Hotels"
    },
    ar: {
      title: "متعة لندن",
      hotels: [
        {
          name: "ذا سافوي لندن",
          image: "/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png",
          stars: 5,
          features: [
            { icon: BedDouble, text: "غرفة مزدوجة لشخصين" },
            { icon: Coffee, text: "شامل الإفطار" },
            { icon: Receipt, text: "شامل الضريبة" },
            { icon: CalendarDays, text: "7 أيام / 8 ليالي" }
          ],
          price: "7,800 ريال"
        },
        {
          name: "ذا ريتز لندن",
          image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png",
          stars: 5,
          features: [
            { icon: BedDouble, text: "غرفة مزدوجة لشخصين" },
            { icon: Coffee, text: "شامل الإفطار" },
            { icon: Receipt, text: "شامل الضريبة" },
            { icon: CalendarDays, text: "7 أيام / 8 ليالي" }
          ],
          price: "7,800 ريال"
        },
        {
          name: "ماندارين أورينتال هايد بارك",
          image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
          stars: 5,
          features: [
            { icon: BedDouble, text: "غرفة مزدوجة لشخصين" },
            { icon: Coffee, text: "شامل الإفطار" },
            { icon: Receipt, text: "شامل الضريبة" },
            { icon: CalendarDays, text: "7 أيام / 8 ليالي" }
          ],
          price: "7,800 ريال"
        }
      ],
      bookNow: "عرض الفنادق"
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
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
              {text.title}
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {text.hotels.map((hotel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="h-64 relative overflow-hidden">
                  <img 
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    {[...Array(hotel.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-tajawal font-bold text-primary mb-4">
                    {hotel.name}
                  </h3>

                  <div className="space-y-3 mb-6">
                    {hotel.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-600">
                        <feature.icon className="w-5 h-5" />
                        <span className="font-tajawal">{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[#ea384c] font-tajawal text-3xl font-bold text-center mb-6">
                    {hotel.price}
                  </p>

                  <Button 
                    onClick={() => navigate('/london-hotels')}
                    className="w-full py-6 text-lg font-tajawal"
                  >
                    {text.bookNow}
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

export default LondonOffer;
