
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";

const MalaysiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);

  const packages = [
    {
      title: isEnglish ? "Kuala Lumpur City Break" : "عطلة كوالالمبور",
      description: isEnglish 
        ? "5 Days\nLuxury Hotels\nCity Tours\nAll Transfers" 
        : "5 أيام\nفنادق فاخرة\nجولات في المدينة\nجميع التنقلات",
      price: isEnglish ? "From $700" : "من 700 دولار",
      image: "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
    },
    {
      title: isEnglish ? "Langkawi Paradise" : "جنة لانكاوي",
      description: isEnglish 
        ? "7 Days\nBeach Resort\nIsland Tours\nAll Inclusive" 
        : "7 أيام\nمنتجع شاطئي\nجولات في الجزر\nإقامة شاملة",
      price: isEnglish ? "From $900" : "من 900 دولار",
      image: "/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png"
    },
    {
      title: isEnglish ? "Penang Heritage" : "تراث بينانج",
      description: isEnglish 
        ? "6 Days\nCultural Tours\nTemple Visits\nFood Tours" 
        : "6 أيام\nجولات ثقافية\nزيارات المعابد\nجولات طعام",
      price: isEnglish ? "From $750" : "من 750 دولار",
      image: "/lovable-uploads/ee6c4306-aea2-4201-b176-0c797a1fc984.png"
    },
    {
      title: isEnglish ? "Borneo Adventure" : "مغامرة بورنيو",
      description: isEnglish 
        ? "8 Days\nNature Resort\nWildlife Tours\nPrivate Guide" 
        : "8 أيام\nمنتجع طبيعي\nجولات برية\nمرشد خاص",
      price: isEnglish ? "From $1,100" : "من 1,100 دولار",
      image: "/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={packages[0].image}
          alt="Malaysia Packages Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Malaysia Packages" : "باقات ماليزيا"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Discover the diversity of Malaysia" 
                : "اكتشف تنوع ماليزيا"}
            </p>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <PackageCard
              key={index}
              {...pkg}
              index={index}
              buttonText={isEnglish ? "Book Now" : "احجز الآن"}
              onButtonClick={() => console.log(`Booking ${pkg.title}`)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default MalaysiaPackages;
