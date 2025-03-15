import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";
import { MapPin } from "lucide-react";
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
      description: isEnglish ? "Savor authentic cuisine and art" : "تذوق مُتعة السفر وجمال الطبيعة",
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
                  className={`bg-gradient-to-br ${item.color} backdrop-blur-md rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col relative`}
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
                      <p className="text-white font-bold">
                        {item.price}
                      </p>
                    </div>
                  </div>
                  
                  <div className="absolute top-5 left-0">
                    <div className="relative h-8">
                      <div className="absolute h-full bg-gradient-to-r from-red-600 to-red-500 pl-4 pr-6 flex items-center justify-center shadow-lg z-10">
                        <span className="text-white font-bold text-sm whitespace-nowrap">
                          {isEnglish ? "In April" : "في أبريل"}
                        </span>
                      </div>
                      <div className="absolute top-0 right-0 h-0 w-0 border-t-[16px] border-b-[16px] border-l-0 border-r-[12px] border-t-transparent border-b-transparent border-r-red-500"></div>
                      <div className="absolute left-0 -bottom-1 h-2 w-2 bg-red-800 rounded-br-sm"></div>
                    </div>
                  </div>

                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex items-center gap-4 justify-center mb-6">
                      <div className="bg-white/10 p-3 rounded-xl">
                        <MapPin className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-tajawal font-bold text-white">
                        {item.country}
                      </h3>
                    </div>
                    <p className="text-lg text-white/80 font-tajawal mb-6 text-center">
                      {item.description}
                    </p>
                    <div className="mt-auto flex justify-center">
                      <Button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCountryClick(item.country);
                        }}
                        className="w-full max-w-[200px] bg-white/10 hover:bg-white/20 text-white font-tajawal"
                      >
                        {isEnglish ? "Discover Package" : "اكتشف الباكج"}
                      </Button>
                    </div>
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
