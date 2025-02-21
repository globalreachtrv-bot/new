
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, ChevronRight } from "lucide-react";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Flights = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Cruise Trips",
      subtitle: "Enjoy luxury sea voyages to the most beautiful destinations around the world",
      button: "Discover More",
      deals: [
        {
          title: "Barcelona Cruise",
          description: "Princess Cruises\n7 Nights Mediterranean Sea\nInside Cabin: Starting from SAR 9,888 for two\nOutside Cabin: Starting from SAR 10,333 for two\nBalcony Cabin: Starting from SAR 13,777 for two",
          price: "Starting from $899",
          departure: "Barcelona"
        },
        {
          title: "Italian Cruise",
          description: "Royal Caribbean Cruise\n7 Nights Mediterranean Sea\nInside Cabin: Starting from SAR 10,095 for two\nOutside Cabin: Starting from SAR 10,500 for two\nBalcony Cabin: Starting from SAR 11,250 for two",
          departure: "Rome"
        }
      ]
    },
    ar: {
      title: "رحلات كروز",
      subtitle: "استمتع برحلات بحرية فاخرة إلى أجمل الوجهات حول العالم",
      button: "اكتشف المزيد",
      deals: [
        {
          title: "كروز من برشلونة",
          description: "الأميرة كروز لاين (Princess Cruises)\n7 ليال البحر الأبيض المتوسط\nكابينة داخليه : ابتداء من 9,888 للشخصين SAR\nكابينة خارجية : ابتداء من 10,333 للشخصين SAR\nكابينة مع بلكونه : ابتداء من 13,777 للشخصين SAR",
          departure: "برشلونة"
        },
        {
          title: "كروز من ايطاليا",
          description: "رويال كاريبيان كروز\n7 ليال البحر الأبيض المتوسط\nكابينة داخليه : ابتداء من 10,095 للشخصين SAR\nكابينة خارجية : ابتداء من 10,500 للشخصين SAR\nكابينة مع بلكونه : ابتداء من 11,250 للشخصين SAR",
          departure: "روما"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const getBackgroundImage = (title: string) => {
    if (title === "Barcelona Cruise" || title === "كروز من برشلونة") {
      return "url('https://images.unsplash.com/photo-1500375592092-40eb2168fd21')";
    }
    if (title === "Italian Cruise" || title === "كروز من ايطاليا") {
      return "url('https://images.unsplash.com/photo-1605218074967-441d46ce4f66')";
    }
    return "";
  };

  const handleCardClick = (title: string) => {
    if (title === "Barcelona Cruise" || title === "كروز من برشلونة") {
      navigate('/barcelona-cruise');
    }
    if (title === "Italian Cruise" || title === "كروز من ايطاليا") {
      navigate('/italy-cruise');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-tajawal font-bold text-primary mb-6 bg-gradient-to-r from-[#800020] to-[#B22222] bg-clip-text text-transparent">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal max-w-2xl mx-auto">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {text.deals.map((deal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="cursor-pointer group"
            >
              <Card 
                className="hover:shadow-2xl transition-all duration-300 bg-[#800020]/80 relative overflow-hidden h-full transform hover:-translate-y-1"
                style={{
                  backgroundImage: getBackgroundImage(deal.title),
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#800020]/80 to-[#800020]/95 group-hover:from-[#800020]/70 group-hover:to-[#800020]/90 transition-all duration-300"></div>
                <div className="relative z-10">
                  <CardHeader>
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Plane className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="font-tajawal text-2xl text-white mb-4">{deal.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-white/90 font-tajawal mb-2 whitespace-pre-line leading-relaxed">
                      {deal.description}
                    </p>
                    <p className="text-white/90 font-tajawal mb-4 flex items-center gap-2">
                      <span>{isEnglish ? "From: " : "من: "}</span>
                      <span className="font-semibold">{deal.departure}</span>
                    </p>
                    {deal.price && (
                      <p className="text-white font-tajawal font-bold text-xl">
                        {deal.price}
                      </p>
                    )}
                    <Button
                      onClick={() => handleCardClick(deal.title)}
                      className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/40 hover:border-white/60 transition-all duration-300 mt-4 group-hover:translate-y-0 transform hover:scale-105"
                    >
                      <span className="font-tajawal">{text.button}</span>
                      <ChevronRight className="w-4 h-4 mr-2" />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Flights;
