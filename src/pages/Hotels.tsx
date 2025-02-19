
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
          title: "Russia Package",
          description: "10 days between Moscow & St. Petersburg\n4-star hotels with breakfast for 2 persons\nTrain tickets included",
          price: "Starting from $1,733",
          image: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a"
        },
        {
          title: "Thailand Package",
          description: "Bangkok - Phuket\n10 days for 2 persons\n5-star hotels with breakfast\nDomestic flights included",
          price: "Starting from $1,227",
          image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
        },
        {
          title: "Azerbaijan Package - 7 Days",
          description: "Meet & Assist\n5-star hotels with breakfast\nDaily tours included",
          price: "Starting from $1,413",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
        },
        {
          title: "Northern Turkey",
          description: "Trabzon - Uzungol\n11 days\nIncludes:\nAirport transfers\n5-star hotels with breakfast",
          price: "Starting from $1,947",
          image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
        }
      ]
    },
    ar: {
      title: "باقات حول العالم",
      subtitle: "اكتشف أفضل عروض الفنادق لدينا",
      deals: [
        {
          title: "باكج روسيا",
          description: "10 أيام بين موسكو و سانت بطرسبرغ\nفنادق 4 نجوم مع الافطار لشخصين\nشامل تذاكر القطار",
          price: "ابتداء من 6500 ريال",
          image: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a"
        },
        {
          title: "باكج تايلند",
          description: "بانكوك - بوكيت\n10 ايام لشخصين\nاقامه 5 نجوم مع الافطار\nشامل الطيران الداخلي",
          price: "ابتداء من 4600 ريال",
          image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
        },
        {
          title: "باكج اذربيجان 7 ايام",
          description: "استقبال وتوصيل\nفنادق 5 نجوم مع الافطار\nجولات سياحيه يوميه",
          price: "ابتداء من 5300 ريال",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
        },
        {
          title: "شمال تركيا",
          description: "طربزون - ازنقول\n11 يوم\nيشمل على:\nسياره استلام وتسليم من المطار\nفنادق 5 نجوم مع الافطار",
          price: "ابتداء من 7300 ريال",
          image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {text.deals.map((deal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleCardClick(deal.title)}
              className="cursor-pointer"
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
                <div className="h-72 overflow-hidden">
                  <img 
                    src={deal.image} 
                    alt={deal.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="p-6">
                  <CardTitle className="font-tajawal text-2xl font-bold text-primary">{deal.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <p className="text-gray-600 font-tajawal mb-6 whitespace-pre-line text-lg leading-relaxed">
                    {deal.description}
                  </p>
                  <p className="text-accent font-tajawal font-bold text-xl bg-accent/5 p-3 rounded-lg inline-block">
                    {deal.price}
                  </p>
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
