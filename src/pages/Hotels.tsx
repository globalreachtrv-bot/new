
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Hotels = () => {
  const [isEnglish, setIsEnglish] = useState(false);

  const content = {
    en: {
      title: "Hotels & Accommodations",
      subtitle: "Discover our best hotel deals",
      deals: [
        {
          title: "Luxury Stay in Riyadh",
          description: "5-star hotel experience with breakfast included",
          price: "Starting from $200/night",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
        },
        {
          title: "Makkah Hotel Package",
          description: "Special rates for religious tourism",
          price: "Starting from $150/night",
          image: "https://images.unsplash.com/photo-1582719508461-905c673771fd"
        },
        {
          title: "Jeddah Beachfront Resort",
          description: "Experience the Red Sea luxury",
          price: "Starting from $180/night",
          image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
        }
      ]
    },
    ar: {
      title: "الفنادق والإقامة",
      subtitle: "اكتشف أفضل عروض الفنادق لدينا",
      deals: [
        {
          title: "إقامة فاخرة في الرياض",
          description: "تجربة فندق 5 نجوم مع إفطار مجاني",
          price: "تبدأ من 750 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
        },
        {
          title: "باقة فندق مكة",
          description: "أسعار خاصة للسياحة الدينية",
          price: "تبدأ من 560 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1582719508461-905c673771fd"
        },
        {
          title: "منتجع جدة على البحر",
          description: "استمتع بفخامة البحر الأحمر",
          price: "تبدأ من 675 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar isEnglish={isEnglish} setIsEnglish={setIsEnglish} />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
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
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={deal.image} 
                  alt={deal.title}
                  className="w-full h-48 object-cover"
                />
                <CardHeader>
                  <CardTitle className="font-tajawal">{deal.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 font-tajawal mb-4">{deal.description}</p>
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

export default Hotels;
