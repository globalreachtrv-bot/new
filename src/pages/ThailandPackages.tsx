
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";

const ThailandPackages = () => {
  const { isEnglish } = useContext(LanguageContext);

  const packages = [
    {
      title: isEnglish ? "Bangkok & Pattaya Combo" : "باقة بانكوك وباتايا",
      description: isEnglish 
        ? "7 Days\nLuxury Hotels\nDomestic Flights\nAll Transfers\nCity Tours" 
        : "7 أيام\nفنادق فاخرة\nطيران داخلي\nجميع التنقلات\nجولات في المدينة",
      price: isEnglish ? "From $800" : "من 800 دولار",
      image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
    },
    {
      title: isEnglish ? "Phuket Paradise" : "جنة بوكيت",
      description: isEnglish 
        ? "6 Days\nBeach Resort\nDomestic Flights\nIsland Tours" 
        : "6 أيام\nمنتجع شاطئي\nطيران داخلي\nجولات في الجزر",
      price: isEnglish ? "From $900" : "من 900 دولار",
      image: "/lovable-uploads/e9a084bc-abe2-4049-ad62-a149fb1ca7b5.png"
    },
    {
      title: isEnglish ? "Chiang Mai Explorer" : "استكشاف شيانغ ماي",
      description: isEnglish 
        ? "5 Days\nCultural Experience\nDomestic Flights\nTemple Tours" 
        : "5 أيام\nتجربة ثقافية\nطيران داخلي\nجولات المعابد",
      price: isEnglish ? "From $750" : "من 750 دولار",
      image: "/lovable-uploads/db28a811-a1c1-4818-b956-e5bd8073e10c.png"
    },
    {
      title: isEnglish ? "Koh Samui Bliss" : "نعيم كوه ساموي",
      description: isEnglish 
        ? "8 Days\nLuxury Villa\nDomestic Flights\nBeach Activities" 
        : "8 أيام\nفيلا فاخرة\nطيران داخلي\nنشاطات شاطئية",
      price: isEnglish ? "From $1,100" : "من 1,100 دولار",
      image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={packages[0].image}
          alt="Thailand Packages Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Thailand Packages" : "باقات تايلند"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Explore the beauty of Thailand" 
                : "اكتشف جمال تايلند"}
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

export default ThailandPackages;
