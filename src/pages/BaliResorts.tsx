
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Heart, MapPin, PalmTree, Spa, Waves } from "lucide-react";

const BaliResorts = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const content = {
    en: {
      title: "Bali Resorts",
      subtitle: "Experience Paradise on Earth",
      description: "Discover our handpicked collection of luxury resorts in Bali, where traditional Balinese hospitality meets modern comfort.",
      resorts: [
        {
          name: "Tropical Paradise Villa",
          description: "Beachfront villa with private pool and traditional design",
          price: "$450/night",
          features: ["Private Beach", "Spa Services", "Cultural Tours", "Infinity Pool"]
        },
        {
          name: "Ubud Jungle Resort",
          description: "Eco-friendly resort nestled in lush rainforest",
          price: "$380/night",
          features: ["Rice Field View", "Yoga Classes", "Nature Walks", "Organic Restaurant"]
        },
        {
          name: "Uluwatu Cliff Resort",
          description: "Luxurious clifftop resort with ocean views",
          price: "$520/night",
          features: ["Ocean View", "Private Butler", "Temple Tours", "Sunset Lounge"]
        }
      ],
      contactButton: "Book Now"
    },
    ar: {
      title: "منتجعات بالي",
      subtitle: "اختبر الجنة على الأرض",
      description: "اكتشف مجموعتنا المختارة من المنتجعات الفاخرة في بالي، حيث تلتقي الضيافة البالية التقليدية مع الراحة العصرية.",
      resorts: [
        {
          name: "فيلا الجنة الاستوائية",
          description: "فيلا على الشاطئ مع مسبح خاص وتصميم تقليدي",
          price: "450$ / ليلة",
          features: ["شاطئ خاص", "خدمات السبا", "جولات ثقافية", "مسبح لا نهائي"]
        },
        {
          name: "منتجع أوبود الغابة",
          description: "منتجع صديق للبيئة محاط بالغابات المطيرة",
          price: "380$ / ليلة",
          features: ["إطلالة على حقول الأرز", "دروس يوغا", "مشي في الطبيعة", "مطعم عضوي"]
        },
        {
          name: "منتجع أولواتو على المنحدر",
          description: "منتجع فاخر على قمة المنحدر مع إطلالات على المحيط",
          price: "520$ / ليلة",
          features: ["إطلالة على المحيط", "خادم خاص", "جولات المعابد", "صالة الغروب"]
        }
      ],
      contactButton: "احجز الآن"
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100">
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
            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4"
            alt="Bali"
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
                    <PalmTree className="w-5 h-5" />
                    <span className="font-tajawal">{resort.price}</span>
                  </div>
                  <div className="space-y-2">
                    {resort.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-600">
                        {idx === 0 && <Waves className="w-4 h-4 text-accent" />}
                        {idx === 1 && <Spa className="w-4 h-4 text-accent" />}
                        {idx === 2 && <MapPin className="w-4 h-4 text-accent" />}
                        {idx === 3 && <PalmTree className="w-4 h-4 text-accent" />}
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

export default BaliResorts;
