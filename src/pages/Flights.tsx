
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane } from "lucide-react";
import { LanguageContext } from "../App";

const Flights = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Cruise Trips",
      subtitle: "Enjoy luxury sea voyages to the most beautiful destinations around the world",
      deals: [
        {
          title: "Dubai Special Offer",
          description: "Direct flights to Dubai",
          price: "Starting from $299",
          departure: "Riyadh"
        },
        {
          title: "London Weekend Gateway",
          description: "Premium economy seats available",
          price: "Starting from $699",
          departure: "Jeddah"
        },
        {
          title: "Istanbul Adventure",
          description: "Flexible booking options",
          price: "Starting from $399",
          departure: "Dammam"
        }
      ]
    },
    ar: {
      title: "رحلات كروز",
      subtitle: "استمتع برحلات بحرية فاخرة إلى أجمل الوجهات حول العالم",
      deals: [
        {
          title: "عرض خاص إلى دبي",
          description: "رحلات مباشرة إلى دبي",
          price: "تبدأ من 1,120 ريال",
          departure: "الرياض"
        },
        {
          title: "عطلة نهاية الأسبوع في لندن",
          description: "مقاعد الدرجة السياحية المميزة متوفرة",
          price: "تبدأ من 2,620 ريال",
          departure: "جدة"
        },
        {
          title: "مغامرة اسطنبول",
          description: "خيارات حجز مرنة",
          price: "تبدأ من 1,495 ريال",
          departure: "الدمام"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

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
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <Plane className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="font-tajawal">{deal.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 font-tajawal mb-2">{deal.description}</p>
                  <p className="text-gray-600 font-tajawal mb-4">
                    {isEnglish ? "From: " : "من: "}{deal.departure}
                  </p>
                  <p className="text-accent font-tajawal font-bold">{deal.price}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Flights;
