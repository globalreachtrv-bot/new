
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Hotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const destinationsData = [
    { name: isEnglish ? 'Russia' : 'روسيا', percentage: 15 },
    { name: isEnglish ? 'Turkey' : 'تركيا', percentage: 10 },
    { name: isEnglish ? 'Thailand' : 'تايلند', percentage: 12 },
    { name: isEnglish ? 'Poland' : 'بولندا', percentage: 8 },
    { name: isEnglish ? 'London' : 'لندن', percentage: 20 },
    { name: isEnglish ? 'Indonesia' : 'اندونيسيا', percentage: 5 },
    { name: isEnglish ? 'Egypt' : 'مصر', percentage: 18 },
    { name: isEnglish ? 'Dubai' : 'دبي', percentage: 7 },
    { name: isEnglish ? 'Morocco' : 'المغرب', percentage: 5 }
  ];

  const content = {
    en: {
      title: "Packages Around the World",
      subtitle: "Discover our best hotel deals",
      chartTitle: "Most Popular Destinations from Saudi Arabia",
      deals: [
        {
          title: "Bosnia and Herzegovina Package",
          description: "8 days in Sarajevo\nMelek Regency Hotel - 5 stars\nBreakfast included for 2 persons\nAirport pickup included\n\n5 days\nDeluxe room\nBreakfast included\nTax included",
          price: "Starting from $1,733",
          image: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a"
        },
        {
          title: "Istanbul Package - 10 Days",
          description: "Istanbul - Bursa - Sapanca\nIncludes airport transfers\n4-star hotels with breakfast\nTouristic tours included",
          price: "Starting from $2,293",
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
        },
        {
          title: "Georgia Package",
          description: "Tbilisi & Batumi\n8 days tour\n4-star hotels with breakfast\nAll transfers included",
          price: "Starting from $1,500",
          image: "https://images.unsplash.com/photo-1565109298090-5a4951624745"
        },
        {
          title: "Armenia Package",
          description: "Yerevan & Lake Sevan\n7 days tour\n4-star hotels with breakfast\nAll transfers included",
          price: "Starting from $1,600",
          image: "https://images.unsplash.com/photo-1589998059171-988d887df646"
        },
        {
          title: "Albania Package",
          description: "Tirana & Albanian Riviera\n9 days tour\n4-star hotels with breakfast\nAll transfers included",
          price: "Starting from $1,400",
          image: "https://images.unsplash.com/photo-1601232391536-69f73c0bb55e"
        },
        {
          title: "Serbia Package",
          description: "Belgrade & Novi Sad\n8 days tour\n4-star hotels with breakfast\nAll transfers included",
          price: "Starting from $1,350",
          image: "https://images.unsplash.com/photo-1608821664580-8886a929d6a8"
        }
      ]
    },
    ar: {
      title: "باقات حول العالم",
      subtitle: "اكتشف أفضل عروض الفنادق لدينا",
      chartTitle: "الوجهات الأكثر طلباً من السعودية",
      deals: [
        {
          title: "باكج البوسنة والهرسك",
          description: "8 أيام بين سراييفو\nفندق ملك رجنسي  5 نجوم\nمع الافطار لشخصين\nسياره استلام من المطار\n\n٥ أيام\nغرفة ديلوكس\nشامل الإفطار\nشامل الضريبة",
          price: "ابتداء من 6500 ريال",
          image: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a"
        },
        {
          title: "باكج اسطنبول 10 ايام",
          description: "اسطنبول - بورصه - سبنجه\nشامل الاستقبال والتوصيل\nفنادق 4 نجوم مع الافطار\nجولات سياحيه",
          price: "ابتداء من 8600 ريال",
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
        },
        {
          title: "باكج جورجيا",
          description: "تبليسي وباتومي\n8 أيام\nفنادق 4 نجوم مع الافطار\nشامل جميع التنقلات",
          price: "ابتداء من 5600 ريال",
          image: "https://images.unsplash.com/photo-1565109298090-5a4951624745"
        },
        {
          title: "باكج ارمينيا",
          description: "يريفان وبحيرة سيفان\n7 أيام\nفنادق 4 نجوم مع الافطار\nشامل جميع التنقلات",
          price: "ابتداء من 6000 ريال",
          image: "https://images.unsplash.com/photo-1589998059171-988d887df646"
        },
        {
          title: "باكج البانيا",
          description: "تيرانا والريفيرا الألبانية\n9 أيام\nفنادق 4 نجوم مع الافطار\nشامل جميع التنقلات",
          price: "ابتداء من 5250 ريال",
          image: "https://images.unsplash.com/photo-1601232391536-69f73c0bb55e"
        },
        {
          title: "باكج صربيا",
          description: "بلغراد ونوفي ساد\n8 أيام\nفنادق 4 نجوم مع الافطار\nشامل جميع التنقلات",
          price: "ابتداء من 5050 ريال",
          image: "https://images.unsplash.com/photo-1608821664580-8886a929d6a8"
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
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      
      <div className="relative">
        <Navbar />
        
        <main className="container mx-auto px-4 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-tajawal font-bold text-white mb-4">
              {text.title}
            </h1>
            <p className="text-xl text-gray-200 font-tajawal">
              {text.subtitle}
            </p>
          </motion.div>

          {/* Chart Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 bg-white/50 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-3xl mx-auto"
          >
            <h2 className="text-xl font-tajawal font-bold text-primary mb-4 text-center">
              {text.chartTitle}
            </h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={destinationsData} margin={{ top: 5, right: 20, bottom: 60, left: 20 }}>
                  <XAxis 
                    dataKey="name" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    interval={0}
                    stroke="#666"
                    fontSize={14}
                    tickMargin={25}
                    fontFamily="Tajawal"
                  />
                  <YAxis
                    tickFormatter={(value) => `${value}%`}
                    stroke="#666"
                    fontSize={12}
                  />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Bar 
                    dataKey="percentage" 
                    fill="#F97316"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-[1400px] mx-auto">
            {text.deals.map((deal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleCardClick(deal.title)}
                className="cursor-pointer"
              >
                <Card className="bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={deal.image} 
                      alt={deal.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="font-tajawal text-xl font-bold text-primary">{deal.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <p className="text-gray-600 font-tajawal mb-4 whitespace-pre-line text-base leading-relaxed">
                      {deal.description}
                    </p>
                    <p className="text-accent font-tajawal font-bold text-lg bg-accent/5 p-2 rounded-lg inline-block">
                      {deal.price}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Hotels;
