
import { useContext, useState } from "react";
import { LanguageContext } from "../../../App";
import { motion } from "framer-motion";
import { PackageCard } from "@/components/home/PackageCard";

export const PackageSection = ({ onBookNowClick }: { onBookNowClick: () => void }) => {
  const { isEnglish } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState("packages");

  const packages = [
    {
      title: isEnglish ? "5 Days Package" : "باكج 5 أيام",
      description: isEnglish 
        ? "5 Days\n5-Star Hotel\nBreakfast Included\nAirport Transfers\nCity Tours" 
        : "5 أيام\nفندق 5 نجوم\nشامل الإفطار\nشامل الاستقبال والتوديع\nشامل الجولات السياحية",
      price: isEnglish ? "From $800" : "من 800 دولار",
      image: "/lovable-uploads/95472127-29a4-4561-97bd-2b160d70a083.png"
    },
    {
      title: isEnglish ? "6 Days Package" : "باكج 6 أيام",
      description: isEnglish 
        ? "6 Days\n5-Star Hotel\nBreakfast Included\nAirport Transfers\nCity Tours" 
        : "6 أيام\nفندق 5 نجوم\nشامل الإفطار\nشامل الاستقبال والتوديع\nشامل الجولات السياحية",
      price: isEnglish ? "From $1,200" : "من 1,200 دولار",
      image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
    },
    {
      title: isEnglish ? "8 Days Package" : "باكج 8 أيام",
      description: isEnglish 
        ? "8 Days\n5-Star Hotel\nBreakfast Included\nAirport Transfers\nCity Tours" 
        : "8 أيام\nفندق 5 نجوم\nشامل الإفطار\nشامل الاستقبال والتوديع\nشامل الجولات السياحية",
      price: isEnglish ? "From $1,500" : "من 1,500 دولار",
      image: "/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png"
    }
  ];

  return (
    <div className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-tajawal mb-4">
          {isEnglish ? "Our Singapore Packages" : "باقاتنا إلى سنغافورة"}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#33C3F0] to-[#6366F1] mx-auto mb-6 rounded-full"></div>
      </motion.div>

      <div className="flex justify-center mb-8">
        <div className="bg-white rounded-full p-1 shadow-md">
          <button
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeTab === "packages" 
                ? "bg-gradient-to-r from-[#33C3F0] to-[#6366F1] text-white shadow-md" 
                : "text-gray-600 hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("packages")}
          >
            {isEnglish ? "Packages" : "الباقات"}
          </button>
          <button
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeTab === "booking" 
                ? "bg-gradient-to-r from-[#33C3F0] to-[#6366F1] text-white shadow-md" 
                : "text-gray-600 hover:bg-gray-100"
            }`}
            onClick={() => {
              setActiveTab("booking");
              onBookNowClick();
            }}
          >
            {isEnglish ? "Book Now" : "احجز الآن"}
          </button>
        </div>
      </div>

      {activeTab === "packages" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <PackageCard
                package={pkg}
                buttonText={isEnglish ? "Book Now" : "احجز الآن"}
                onClick={() => {
                  setActiveTab("booking");
                  onBookNowClick();
                }}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
