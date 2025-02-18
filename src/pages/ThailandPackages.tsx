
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
        ? "7 Days - Luxury Hotels\nDomestic Flights\nTransfers Included\nCity Tours" 
        : "7 أيام - فنادق فاخرة\nطيران داخلي\nاستقبال وتوصيل\nجولات في المدينة",
      price: isEnglish ? "From $800" : "من 800 دولار",
      image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
    },
    {
      title: isEnglish ? "Phuket Paradise" : "جنة بوكيت",
      description: isEnglish 
        ? "6 Days - Beach Resort\nDomestic Flights\nAirport Transfers\nIsland Tours" 
        : "6 أيام - منتجع شاطئي\nطيران داخلي\nنقل من وإلى المطار\nجولات في الجزر",
      price: isEnglish ? "From $900" : "من 900 دولار",
      image: "/lovable-uploads/e9a084bc-abe2-4049-ad62-a149fb1ca7b5.png"
    },
    {
      title: isEnglish ? "Chiang Mai Explorer" : "استكشاف شيانغ ماي",
      description: isEnglish 
        ? "5 Days - Cultural Experience\nDomestic Flights\nAll Transfers\nTemple Tours" 
        : "5 أيام - تجربة ثقافية\nطيران داخلي\nجميع التنقلات\nجولات المعابد",
      price: isEnglish ? "From $750" : "من 750 دولار",
      image: "/lovable-uploads/db28a811-a1c1-4818-b956-e5bd8073e10c.png"
    },
    {
      title: isEnglish ? "Koh Samui Bliss" : "نعيم كوه ساموي",
      description: isEnglish 
        ? "8 Days - Luxury Villa\nDomestic Flights\nPrivate Transfers\nBeach Activities" 
        : "8 أيام - فيلا فاخرة\nطيران داخلي\nنقل خاص\nنشاطات شاطئية",
      price: isEnglish ? "From $1,100" : "من 1,100 دولار",
      image: "/lovable-uploads/e355b54a-5a2b-4afc-ba44-ca075210361f.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-purple-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4 font-tajawal">
            {isEnglish ? "Thailand Packages" : "باقات تايلند"}
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto font-tajawal leading-relaxed">
            {isEnglish 
              ? "Explore the beauty of Thailand with our all-inclusive packages featuring domestic flights and transfers"
              : "اكتشف جمال تايلند مع باقاتنا الشاملة للطيران الداخلي وخدمات النقل"}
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

export default ThailandPackages;
