import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LanguageContext } from "../App";

const Hotels = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Packages Around the World",
      subtitle: "Discover our best hotel deals",
      deals: [
        {
          title: "Azerbaijan Package - Baku & Gabala",
          description: "5-star hotels, daily tours, breakfast included for 2 persons",
          price: "Starting from $799/person",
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
        },
        {
          title: "Dubai Marina View",
          description: "Spectacular views of Dubai Marina",
          price: "Starting from $250/night",
          image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
        },
        {
          title: "Istanbul Historical Suite",
          description: "Stay in the heart of historical Istanbul",
          price: "Starting from $170/night",
          image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098"
        },
        {
          title: "Cairo Nile View",
          description: "Breathtaking views of the Nile",
          price: "Starting from $160/night",
          image: "https://images.unsplash.com/photo-1431576901776-e539bd916ba2"
        },
        {
          title: "Beirut Seaside Hotel",
          description: "Mediterranean charm and luxury",
          price: "Starting from $190/night",
          image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625"
        },
        {
          title: "Muscat Beach Resort",
          description: "Private beach access and spa services",
          price: "Starting from $220/night",
          image: "https://images.unsplash.com/photo-1524230572899-a752b3835840"
        },
        {
          title: "Abu Dhabi Luxury Palace",
          description: "Experience royal treatment and luxury",
          price: "Starting from $280/night",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
        }
      ]
    },
    ar: {
      title: "باكجات حول العالم",
      subtitle: "اكتشف أفضل عروض الفنادق لدينا",
      deals: [
        {
          title: "باكج أذربيجان - باكو وقبالا",
          description: "فنادق 5 نجوم، جولات سياحية يومية، إفطار لشخصين",
          price: "تبدأ من 2,995 ريال/شخص",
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
        },
        {
          title: "إطلالة مارينا دبي",
          description: "مناظر خلابة على مارينا دبي",
          price: "تبدأ من 940 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
        },
        {
          title: "سويت إسطنبول التاريخي",
          description: "إقامة في قلب إسطنبول التاريخية",
          price: "تبدأ من 640 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098"
        },
        {
          title: "إطلالة النيل القاهرة",
          description: "مناظر خلابة على نهر النيل",
          price: "تبدأ من 600 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1431576901776-e539bd916ba2"
        },
        {
          title: "فندق بيروت البحري",
          description: "سحر البحر المتوسط والفخامة",
          price: "تبدأ من 715 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625"
        },
        {
          title: "منتجع مسقط الشاطئي",
          description: "شاطئ خاص وخدمات سبا",
          price: "تبدأ من 825 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1524230572899-a752b3835840"
        },
        {
          title: "قصر أبوظبي الفاخر",
          description: "تجربة المعاملة الملكية والفخامة",
          price: "تبدأ من 1,050 ريال/ليلة",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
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
