
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";

const SingaporePackages = () => {
  const { isEnglish } = useContext(LanguageContext);

  const packages = [
    {
      title: isEnglish ? "City Explorer Package" : "باقة استكشاف المدينة",
      description: isEnglish 
        ? "4 Days - Luxury Hotel\nAirport Transfers\nCity Tours\nSentosa Island Visit" 
        : "4 أيام - فندق فاخر\nخدمة توصيل من وإلى المطار\nجولات في المدينة\nزيارة جزيرة سنتوسا",
      price: isEnglish ? "From $800" : "من 800 دولار",
      image: "/lovable-uploads/95472127-29a4-4561-97bd-2b160d70a083.png"
    },
    {
      title: isEnglish ? "Family Fun Package" : "باقة المرح العائلي",
      description: isEnglish 
        ? "5 Days - Family Suite\nAll Transfers\nUniversal Studios\nGardens by the Bay" 
        : "5 أيام - جناح عائلي\nجميع خدمات النقل\nيونيفرسال ستوديوز\nحدائق الخليج",
      price: isEnglish ? "From $1,200" : "من 1,200 دولار",
      image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
    },
    {
      title: isEnglish ? "Luxury Escape Package" : "باقة الهروب الفاخر",
      description: isEnglish 
        ? "6 Days - 5-Star Resort\nPrivate Transfers\nMarina Bay Sands\nGourmet Dining" 
        : "6 أيام - منتجع 5 نجوم\nخدمة نقل خاصة\nمارينا باي ساندز\nمطاعم فاخرة",
      price: isEnglish ? "From $1,500" : "من 1,500 دولار",
      image: "/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4 font-tajawal">
            {isEnglish ? "Singapore Packages" : "باقات سنغافورة"}
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto font-tajawal leading-relaxed">
            {isEnglish 
              ? "Explore the Lion City with our exclusive packages including premium transfers and tours"
              : "اكتشف مدينة الأسد مع باقاتنا الحصرية التي تشمل خدمات النقل والجولات المميزة"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

export default SingaporePackages;
