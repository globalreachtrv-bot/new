import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { MapPin } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { EuropeCard } from "../admin/content/types";

export const TimelineSection = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [packages, setPackages] = useState<EuropeCard[]>([]);

  // استرجاع البيانات المحدثة من LocalStorage
  useEffect(() => {
    const savedPackages = localStorage.getItem('europePackages');
    if (savedPackages) {
      const parsedPackages = JSON.parse(savedPackages);
      setPackages(parsedPackages);
    }
  }, []);

  const timelineItems = packages.length > 0 ? packages.map(pkg => ({
    country: isEnglish ? pkg.title.split(" ")[0] : pkg.title,
    date: "May-June 2024",
    color: "from-blue-500/20 to-purple-500/20",
    description: pkg.description,
    image: pkg.image,
    price: pkg.price.replace("Starting from ", "").replace(" SAR", ""),
    link: pkg.link
  })) : [
    { 
      country: isEnglish ? "Poland" : "بولندا", 
      date: "10 May",
      color: "from-blue-500/20 to-purple-500/20",
      description: isEnglish ? "Experience the rich history and culture" : "اكتشف التاريخ والثقافة الغنية",
      image: "/lovable-uploads/d28a8c3d-c037-41c3-b769-ea082e23a1b9.png",
      price: "7,900",
      link: "/poland-tour"
    },
    { 
      country: isEnglish ? "Austria" : "النمسا", 
      date: "15 May",
      color: "from-red-500/20 to-pink-500/20",
      description: isEnglish ? "Discover alpine beauty and classical music" : "اكتشف جمال جبال الألب والموسيقى الكلاسيكية",
      image: "/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png",
      price: "14,500",
      link: "/austria-tour"
    },
    { 
      country: isEnglish ? "Italy" : "إيطاليا", 
      date: "20 May",
      color: "from-green-500/20 to-emerald-500/20",
      description: isEnglish ? "Savor authentic cuisine and art" : "استمتع بالمطبخ الأصيل والفن",
      image: "/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png",
      price: "12,400",
      link: "/italy-tour"
    },
    { 
      country: isEnglish ? "Russia" : "روسيا",
      date: "10 June",
      color: "from-red-500/20 to-orange-500/20",
      description: isEnglish ? "Discover the rich history and architecture" : "اكتشف التاريخ والعمارة الغنية",
      image: "/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png",
      price: "6,300",
      link: "/russia-tour"
    },
    { 
      country: isEnglish ? "Spain" : "إسبانيا", 
      date: "30 May",
      color: "from-amber-500/20 to-yellow-500/20",
      description: isEnglish ? "Immerse in vibrant culture" : "انغمس في الثقافة النابضة بالحياة",
      image: "/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png",
      price: "9,200",
      link: "/spain-tour"
    },
    { 
      country: isEnglish ? "Switzerland" : "سويسرا", 
      date: "25 May",
      color: "from-indigo-500/20 to-sky-500/20",
      description: isEnglish ? "Adventure in the Swiss Alps" : "مغامرة في جبال الألب السويسرية",
      image: "/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png",
      price: "15,800",
      link: "/swiss-tour"
    },
    { 
      country: isEnglish ? "Czech Republic" : "جمهورية التشيك",
      date: "15 June",
      color: "from-blue-500/20 to-indigo-500/20",
      description: isEnglish ? "Experience medieval charm and modern culture" : "استمتع بالسحر القروسطي والثقافة الحديثة",
      image: "/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png",
      price: "6,741",
      link: "/czech-tour"
    },
    { 
      country: isEnglish ? "Netherlands" : "هولندا",
      date: "20 June",
      color: "from-orange-500/20 to-yellow-500/20",
      description: isEnglish ? "Explore canals, art, and tulip fields" : "اكتشف القنوات والفن وحقول التوليب",
      image: "/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png",
      price: "8,523",
      link: "/netherlands-tour"
    }
  ];

  const groupedItems = timelineItems.reduce((acc, item, index) => {
    const groupIndex = Math.floor(index / 4);
    if (!acc[groupIndex]) acc[groupIndex] = [];
    acc[groupIndex].push(item);
    return acc;
  }, [] as typeof timelineItems[]);

  const handleCountryClick = (link: string) => {
    navigate(link || '/contact');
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
                  onClick={() => handleCountryClick(item.link)}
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
                        <span>{isEnglish ? "SAR" : "ريال"}</span>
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
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/contact');
                      }}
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
