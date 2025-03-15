
import { useContext } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { motion } from "framer-motion";

export const HeroBanner = () => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <div className="w-full h-[50vh] relative overflow-hidden">
      <img 
        src="/lovable-uploads/87d90ed3-6ab2-47c2-bbda-d97cfdc72f16.png"
        alt="Singapore Packages Banner"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center px-4"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white font-tajawal mb-4 tracking-wide">
            {isEnglish ? "Singapore Packages" : "باقات سنغافورة"}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-tajawal">
            {isEnglish 
              ? "Explore the Garden City" 
              : "اكتشف مدينة الحدائق"}
          </p>
          <motion.div 
            className="mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <button 
              onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-[#33C3F0] to-[#6366F1] hover:from-[#2BB3E0] hover:to-[#5354E1] text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105"
            >
              {isEnglish ? "Book Your Trip Now" : "احجز رحلتك الآن"}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
