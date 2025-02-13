
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { useContext } from "react";

interface HeroSectionProps {
  text: {
    hero: {
      title: string;
      subtitle: string;
    };
  };
  currentOffers: string[];
  isEnglish: boolean;
}

export const HeroSection = ({ text, currentOffers, isEnglish }: HeroSectionProps) => {
  return (
    <section className="pt-40 pb-32 px-4">
      <div className="container mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-tajawal font-bold text-white mb-8 leading-tight"
        >
          {text.hero.title}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-100 font-tajawal max-w-3xl mx-auto mb-6 leading-relaxed"
        >
          {text.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative w-full max-w-5xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-4 overflow-hidden"
        >
          <div className="flex items-center gap-2 animate-[slide_60s_linear_infinite]">
            {currentOffers.map((offer, index) => (
              <div 
                key={index}
                className="flex-shrink-0 whitespace-nowrap px-4"
              >
                <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
                  {isEnglish ? "Offers" : "عروض"}
                </span>
                <span className="text-white text-lg mr-2">{offer}</span>
                {index !== currentOffers.length - 1 && (
                  <span className="text-accent mx-4">|</span>
                )}
              </div>
            ))}
            {currentOffers.map((offer, index) => (
              <div 
                key={`duplicate-${index}`}
                className="flex-shrink-0 whitespace-nowrap px-4"
              >
                <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
                  {isEnglish ? "Offers" : "عروض"}
                </span>
                <span className="text-white text-lg mr-2">{offer}</span>
                {index !== currentOffers.length - 1 && (
                  <span className="text-accent mx-4">|</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
