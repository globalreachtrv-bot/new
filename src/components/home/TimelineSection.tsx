
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { Euro, MapPin } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

export const TimelineSection = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const timelineItems = [
    { 
      country: isEnglish ? "Poland" : "بولندا", 
      date: "10 May",
      color: "from-blue-500/20 to-purple-500/20",
      description: isEnglish ? "Experience the rich history and culture" : "اكتشف التاريخ والثقافة الغنية",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
      price: "899€"
    },
    { 
      country: isEnglish ? "Austria" : "النمسا", 
      date: "15 May",
      color: "from-red-500/20 to-pink-500/20",
      description: isEnglish ? "Discover alpine beauty and classical music" : "اكتشف جمال جبال الألب والموسيقى الكلاسيكية",
      image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb",
      price: "1099€"
    },
    { 
      country: isEnglish ? "Italy" : "إيطاليا", 
      date: "20 May",
      color: "from-green-500/20 to-emerald-500/20",
      description: isEnglish ? "Savor authentic cuisine and art" : "استمتع بالمطبخ الأصيل والفن",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
      price: "999€"
    },
    { 
      country: isEnglish ? "Russia" : "روسيا",
      date: "10 June",
      color: "from-red-500/20 to-orange-500/20",
      description: isEnglish ? "Discover the rich history and architecture" : "اكتشف التاريخ والعمارة الغنية",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625",
      price: "1099€"
    },
    { 
      country: isEnglish ? "Spain" : "إسبانيا", 
      date: "30 May",
      color: "from-amber-500/20 to-yellow-500/20",
      description: isEnglish ? "Immerse in vibrant culture" : "انغمس في الثقافة النابضة بالحياة",
      image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff",
      price: "949€"
    },
    { 
      country: isEnglish ? "Switzerland" : "سويسرا", 
      date: "25 May",
      color: "from-indigo-500/20 to-sky-500/20",
      description: isEnglish ? "Adventure in the Swiss Alps" : "مغامرة في جبال الألب السويسرية",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
      price: "1299€"
    },
    { 
      country: isEnglish ? "Czech Republic" : "جمهورية التشيك",
      date: "15 June",
      color: "from-blue-500/20 to-indigo-500/20",
      description: isEnglish ? "Experience medieval charm and modern culture" : "استمتع بالسحر القروسطي والثقافة الحديثة",
      image: "https://images.unsplash.com/photo-1527576539890-dfa815648363",
      price: "899€"
    },
    { 
      country: isEnglish ? "Netherlands" : "هولندا",
      date: "20 June",
      color: "from-orange-500/20 to-yellow-500/20",
      description: isEnglish ? "Explore canals, art, and tulip fields" : "اكتشف القنوات والفن وحقول التوليب",
      image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833",
      price: "999€"
    },
    { 
      country: isEnglish ? "Germany" : "ألمانيا", 
      date: "5 June",
      color: "from-teal-500/20 to-cyan-500/20",
      description: isEnglish ? "Explore medieval castles" : "اكتشف القلاع القديمة",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
      price: "1199€"
    }
  ];

  const groupedItems = timelineItems.reduce((acc, item, index) => {
    const groupIndex = Math.floor(index / 4);
    if (!acc[groupIndex]) acc[groupIndex] = [];
    acc[groupIndex].push(item);
    return acc;
  }, [] as typeof timelineItems[]);

  const handleCountryClick = (country: string) => {
    switch (country.toLowerCase()) {
      case 'poland':
      case 'بولندا':
        navigate('/poland-tour');
        break;
      default:
        navigate('/contact');
    }
  };

  return (
    <section className="py-24 px-4 bg-black/30 backdrop-blur-sm">
      <div className="container mx-auto">
        <h2 className="text-5xl font-tajawal font-bold text-white text-center mb-16">
          {isEnglish ? "Europe Packages" : "باقات أوروبا"}
        </h2>

        <div className="space-y-8">
          {groupedItems.map((group, groupIndex) => (
            <div key={groupIndex} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {group.map((item, index) => (
                <motion.div
                  key={item.country}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className={`bg-gradient-to-br ${item.color} backdrop-blur-md rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer`}
                  onClick={() => handleCountryClick(item.country)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-cover bg-center"
                      whileHover={{ scale: 1.1 }}
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                      <p className="text-white font-bold flex items-center gap-2">
                        <Euro className="w-4 h-4" />
                        {item.price}
                      </p>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center gap-4 justify-center mb-6">
                      <div className="bg-white/10 p-3 rounded-xl">
                        <MapPin className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-tajawal font-bold text-white">
                        {item.country}
                      </h3>
                    </div>
                    <p className="text-xl text-white/90 font-tajawal mb-4">{item.date}</p>
                    <p className="text-lg text-white/80 font-tajawal mb-6">{item.description}</p>
                    <Button 
                      onClick={() => navigate('/contact')}
                      className="w-full bg-white/10 hover:bg-white/20 text-white font-tajawal"
                    >
                      {isEnglish ? "Book Now" : "احجز الآن"}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
