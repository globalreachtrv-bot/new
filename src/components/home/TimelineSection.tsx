
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { MapPin, Calendar } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

export const TimelineSection = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const timelineItems = [
    { 
      country: isEnglish ? "Switzerland" : "سويسرا", 
      color: "from-indigo-500/20 to-sky-500/20",
      description: isEnglish ? "Adventure in the Swiss Alps" : "مغامرة في جبال الألب السويسرية",
      image: "/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png",
      price: "4,875 SAR"
    },
    { 
      country: isEnglish ? "Austria" : "النمسا", 
      color: "from-red-500/20 to-pink-500/20",
      description: isEnglish ? "Discover alpine beauty and classical music" : "اكتشف جمال جبال الألب والموسيقى الكلاسيكية",
      image: "/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png",
      price: "4,125 SAR"
    },
    { 
      country: isEnglish ? "Italy" : "إيطاليا", 
      color: "from-green-500/20 to-emerald-500/20",
      description: isEnglish ? "Savor authentic cuisine and art" : "استمتع بالمطبخ الأصيل والفن",
      image: "/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png",
      price: "3,750 SAR"
    },
    { 
      country: isEnglish ? "Spain" : "إسبانيا", 
      color: "from-amber-500/20 to-yellow-500/20",
      description: isEnglish ? "Immerse in vibrant culture" : "انغمس في الثقافة النابضة بالحياة",
      image: "/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png",
      price: "3,560 SAR"
    },
    { 
      country: isEnglish ? "Poland" : "بولندا", 
      color: "from-blue-500/20 to-purple-500/20",
      description: isEnglish ? "Experience the rich history and culture" : "اكتشف التاريخ والثقافة الغنية",
      image: "/lovable-uploads/d28a8c3d-c037-41c3-b769-ea082e23a1b9.png",
      price: "3,375 SAR"
    },
    { 
      country: isEnglish ? "Russia" : "روسيا",
      color: "from-red-500/20 to-orange-500/20",
      description: isEnglish ? "Discover the rich history and architecture" : "اكتشف التاريخ والعمارة الغنية",
      image: "/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png",
      price: "4,125 SAR"
    },
    { 
      country: isEnglish ? "Czech Republic" : "جمهورية التشيك",
      color: "from-blue-500/20 to-indigo-500/20",
      description: isEnglish ? "Experience medieval charm and modern culture" : "استمتع بالسحر القروسطي والثقافة الحديثة",
      image: "/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png",
      price: "3,375 SAR"
    },
    { 
      country: isEnglish ? "Netherlands" : "هولندا",
      color: "from-orange-500/20 to-yellow-500/20",
      description: isEnglish ? "Explore canals, art, and tulip fields" : "اكتشف القنوات والفن وحقول التوليب",
      image: "/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png",
      price: "3,750 SAR"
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
      case 'austria':
      case 'النمسا':
        navigate('/austria-tour');
        break;
      case 'italy':
      case 'إيطاليا':
        navigate('/italy-tour');
        break;
      case 'russia':
      case 'روسيا':
        navigate('/russia-tour');
        break;
      case 'spain':
      case 'إسبانيا':
        navigate('/spain-tour');
        break;
      case 'switzerland':
      case 'سويسرا':
        navigate('/switzerland-tour');
        break;
      case 'czech republic':
      case 'جمهورية التشيك':
        navigate('/czech-tour');
        break;
      case 'netherlands':
      case 'هولندا':
        navigate('/netherlands-tour');
        break;
      default:
        navigate('/contact');
    }
  };

  return (
    <section className="py-24 px-4 relative bg-gradient-to-br from-black/40 via-[#33C3F0]/5 to-black/40">
      <div className="absolute inset-0 z-0 opacity-5 bg-[url('/lovable-uploads/e0c222fd-bcf4-46d9-b433-c3c8732c8a5d.png')] bg-center bg-cover bg-no-repeat pointer-events-none"></div>
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-tajawal font-bold text-white inline-block mx-auto relative">
            <span className="relative z-10">{isEnglish ? "Europe Packages" : "باقات أوروبا"}</span>
            <motion.span 
              className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-[#33C3F0] to-purple-500 rounded-full" 
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </h2>
        </motion.div>

        <div className="space-y-8">
          {groupedItems.map((group, groupIndex) => (
            <div key={groupIndex} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {group.map((item, index) => (
                <motion.div
                  key={item.country}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    y: -8,
                    transition: { duration: 0.2 }
                  }}
                  className="overflow-hidden rounded-xl shadow-lg cursor-pointer h-full"
                  onClick={() => handleCountryClick(item.country)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={item.image}
                      alt={item.country}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    
                    <div className="absolute top-4 left-4 bg-[#33C3F0]/90 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{isEnglish ? "7 Days" : "7 أيام"}</span>
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-tajawal font-bold text-white">{item.country}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="h-4 w-4 text-[#33C3F0]" />
                        <span className="text-white/90 text-sm font-tajawal">{item.description}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-white/10 backdrop-blur-md">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-sm text-gray-300 font-tajawal">{isEnglish ? "Starting from" : "تبدأ من"}</div>
                      <div className="text-xl font-bold text-[#33C3F0] font-tajawal">{item.price}</div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCountryClick(item.country);
                      }}
                      className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#33C3F0] to-[#2B4C7E] text-white font-tajawal font-medium transition-all duration-200 hover:shadow-lg"
                    >
                      {isEnglish ? "Discover Package" : "اكتشف الباكج"}
                    </motion.button>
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
