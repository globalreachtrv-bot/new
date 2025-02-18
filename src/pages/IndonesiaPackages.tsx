
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";

const IndonesiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);

  const packages = [
    {
      title: isEnglish ? "Bali Paradise Package" : "باقة جنة بالي",
      description: isEnglish 
        ? "7 Days - Luxury Resort, Tours & Activities" 
        : "7 أيام - منتجع فاخر وجولات سياحية ونشاطات",
      price: isEnglish ? "From $1,200" : "من 1,200 دولار",
      image: "/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"
    },
    {
      title: isEnglish ? "Java & Bali Adventure" : "مغامرة جاوة وبالي",
      description: isEnglish 
        ? "10 Days - Cultural Tours & Beach Resort" 
        : "10 أيام - جولات ثقافية ومنتجع شاطئي",
      price: isEnglish ? "From $1,500" : "من 1,500 دولار",
      image: "/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"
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
            {isEnglish ? "Indonesia Packages" : "باقات إندونيسيا"}
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto font-tajawal leading-relaxed">
            {isEnglish 
              ? "Discover the magic of Indonesia with our carefully curated packages"
              : "اكتشف سحر إندونيسيا مع باقاتنا المختارة بعناية"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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

export default IndonesiaPackages;
