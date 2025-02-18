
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
        ? "5 Days - Luxury Hotels\nDomestic Flights\nTransfers Included\nCity Tours" 
        : "5 أيام - فنادق فاخرة\nطيران داخلي\nاستقبال وتوصيل\nجولات في المدينة",
      price: isEnglish ? "From $700" : "من 700 دولار",
      image: "/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
    },
    {
      title: isEnglish ? "Langkawi Paradise" : "جنة لانكاوي",
      description: isEnglish 
        ? "7 Days - Beach Resort\nDomestic Flights\nAirport Transfers\nIsland Tours" 
        : "7 أيام - منتجع شاطئي\nطيران داخلي\nنقل من وإلى المطار\nجولات في الجزر",
      price: isEnglish ? "From $900" : "من 900 دولار",
      image: "/lovable-uploads/e67d772c-6261-43b4-aaf8-ba5caaea2a73.png"
    },
    {
      title: isEnglish ? "Penang Heritage" : "تراث بينانج",
      description: isEnglish 
        ? "6 Days - Cultural Experience\nDomestic Flights\nAll Transfers\nTemple Tours" 
        : "6 أيام - تجربة ثقافية\nطيران داخلي\nجميع التنقلات\nجولات المعابد",
      price: isEnglish ? "From $750" : "من 750 دولار",
      image: "/lovable-uploads/ee6c4306-aea2-4201-b176-0c797a1fc984.png"
    },
    {
      title: isEnglish ? "Borneo Adventure" : "مغامرة بورنيو",
      description: isEnglish 
        ? "8 Days - Nature Resort\nDomestic Flights\nPrivate Transfers\nWildlife Tours" 
        : "8 أيام - منتجع طبيعي\nطيران داخلي\nنقل خاص\nجولات برية",
      price: isEnglish ? "From $1,100" : "من 1,100 دولار",
      image: "/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 via-green-800 to-green-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4 font-tajawal">
            {isEnglish ? "Malaysia Packages" : "باقات ماليزيا"}
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto font-tajawal leading-relaxed">
            {isEnglish 
              ? "Explore the diversity of Malaysia with our all-inclusive packages featuring domestic flights and transfers"
              : "اكتشف تنوع ماليزيا مع باقاتنا الشاملة للطيران الداخلي وخدمات النقل"}
          </p>
        </motion.div>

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
      </div>
    </div>
  );
};

export default MalaysiaPackages;
