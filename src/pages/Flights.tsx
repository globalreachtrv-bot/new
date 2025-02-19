
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane } from "lucide-react";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";

const Flights = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Cruise Trips",
      subtitle: "Enjoy luxury sea voyages to the most beautiful destinations around the world",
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
        },
        {
          title: "Saudi Cruise",
          description: "Experience the Red Sea's hidden gems",
          price: "Starting from $599",
          departure: "Jeddah"
        }
      ]
    },
    ar: {
      title: "رحلات كروز",
      subtitle: "استمتع برحلات بحرية فاخرة إلى أجمل الوجهات حول العالم",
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
        },
        {
          title: "كروز السعودية",
          description: "استمتع بجواهر البحر الأحمر الخفية",
          departure: "جدة"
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
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {text.deals.map((deal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleCardClick(deal.title)}
              className="cursor-pointer"
            >
              <Card 
                className="hover:shadow-lg transition-shadow bg-[#800020]/80 relative overflow-hidden"
                style={{
                  backgroundImage: getBackgroundImage(deal.title),
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="absolute inset-0 bg-[#800020]/80"></div>
                <div className="relative z-10">
                  <CardHeader>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                      <Plane className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="font-tajawal text-white">{deal.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/90 font-tajawal mb-2 whitespace-pre-line">{deal.description}</p>
                    <p className="text-white/90 font-tajawal mb-4">
                      {isEnglish ? "From: " : "من: "}{deal.departure}
                    </p>
                    {deal.price && <p className="text-white font-tajawal font-bold">{deal.price}</p>}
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
