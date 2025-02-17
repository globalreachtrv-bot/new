
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Heart, MapPin, CalendarDays, Euro } from "lucide-react";

const SantoriniResorts = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Santorini Resorts",
      subtitle: "Experience the magic of the Greek Islands",
      description: "Discover our carefully selected luxury resorts in Santorini, offering breathtaking views of the Aegean Sea and world-class amenities.",
      resorts: [
        {
          name: "Sunset Paradise Resort",
          description: "Luxury villa with private infinity pool and caldera views",
          price: "$500/night",
          features: ["Sunset Views", "Spa Access", "Wine Tasting", "Private Pool"]
        },
        {
          name: "Blue Dome Luxury Hotel",
          description: "Traditional cave hotel with modern amenities",
          price: "$450/night",
          features: ["Cave Suite", "Terrace", "Breakfast", "Sea View"]
        },
        {
          name: "Aegean Pearl Resort",
          description: "Beachfront resort with exclusive facilities",
          price: "$600/night",
          features: ["Beach Access", "Gourmet Restaurant", "Spa Center", "Pool"]
        }
      ],
      contactButton: "Book Now"
    },
    ar: {
      title: "منتجعات سانتوريني",
      subtitle: "اختبر سحر الجزر اليونانية",
      description: "اكتشف منتجعاتنا الفاخرة المختارة بعناية في سانتوريني، والتي تقدم إطلالات خلابة على بحر إيجة ومرافق عالمية المستوى.",
      resorts: [
        {
          name: "منتجع غروب الجنة",
          description: "فيلا فاخرة مع مسبح لا نهائي خاص وإطلالات على الكالديرا",
          price: "500$ / ليلة",
          features: ["مناظر الغروب", "دخول السبا", "تذوق النبيذ", "مسبح خاص"]
        },
        {
          name: "فندق القبة الزرقاء الفاخر",
          description: "فندق كهف تقليدي مع مرافق عصرية",
          price: "450$ / ليلة",
          features: ["جناح كهف", "شرفة", "إفطار", "إطلالة على البحر"]
        },
        {
          name: "منتجع لؤلؤة بحر إيجة",
          description: "منتجع على الشاطئ مع مرافق حصرية",
          price: "600$ / ليلة",
          features: ["وصول للشاطئ", "مطعم فاخر", "مركز سبا", "مسبح"]
        }
      ],
      contactButton: "احجز الآن"
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal mb-6">
            {text.subtitle}
          </p>
          <p className="text-lg text-gray-600 font-tajawal max-w-3xl mx-auto">
            {text.description}
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative h-[500px] rounded-3xl overflow-hidden mb-16"
        >
          <img 
            src="https://images.unsplash.com/photo-1551038247-3d9af20df552"
            alt="Santorini"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </motion.div>

        {/* Resorts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {text.resorts.map((resort, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="font-tajawal flex items-center justify-between">
                    {resort.name}
                    <Heart className="w-6 h-6 text-accent" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 font-tajawal mb-4">{resort.description}</p>
                  <div className="flex items-center gap-2 text-accent font-bold mb-4">
                    <Euro className="w-5 h-5" />
                    <span className="font-tajawal">{resort.price}</span>
                  </div>
                  <div className="space-y-2">
                    {resort.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 text-accent" />
                        <span className="font-tajawal">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full mt-6 bg-accent hover:bg-accent/90"
                    onClick={() => navigate('/contact')}
                  >
                    {text.contactButton}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SantoriniResorts;
