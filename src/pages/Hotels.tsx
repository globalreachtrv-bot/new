
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";

const Hotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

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
          title: "Bosnia and Herzegovina Package - 8 Days",
          description: "5-star hotels with breakfast, airport transfers included",
          price: "Starting from $899/person",
          image: "https://images.unsplash.com/photo-1582719508461-905c673771fd"
        },
        {
          title: "Georgia Package - 8 Days",
          description: "5-star hotels, breakfast, daily tours, 3 cities for 2 persons",
          price: "Starting from $999/person",
          image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
        },
        {
          title: "Istanbul, Bursa & Sapanca - 7 Days",
          description: "4-star hotels with breakfast, airport transfers included",
          price: "Starting from $699/person",
          image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
        },
        {
          title: "Dubai Luxury Stay - 4 Days",
          description: "5-star hotel with breakfast, tax included",
          price: "Starting from $599/person",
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
          title: "باكج البوسنة والهرسك - 8 أيام",
          description: "فنادق 5 نجوم شامل الإفطار، سيارة استلام وتسليم من المطار",
          price: "تبدأ من 3,370 ريال/شخص",
          image: "https://images.unsplash.com/photo-1582719508461-905c673771fd"
        },
        {
          title: "باكج جورجيا - 8 أيام",
          description: "فنادق 5 نجوم مع الإفطار، جولات سياحية، 3 مدن لشخصين",
          price: "تبدأ من 3,745 ريال/شخص",
          image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
        },
        {
          title: "اسطنبول، بورصة وسبنجة - 7 أيام",
          description: "فنادق 4 نجوم مع الإفطار، شامل السيارة من المطار",
          price: "تبدأ من 2,620 ريال/شخص",
          image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
        },
        {
          title: "إقامة في دبي - 4 أيام",
          description: "فندق 5 نجوم شامل الإفطار والضريبة",
          price: "تبدأ من 2,245 ريال/شخص",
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

  const handleCardClick = (title: string) => {
    if (title.includes("London") || title.includes("لندن")) {
      navigate('/london-tour');
    }
  };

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
              onClick={() => handleCardClick(deal.title)}
              className="cursor-pointer"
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
