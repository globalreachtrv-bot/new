
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { NewsTicker } from "./NewsTicker";

export const HeroSection = ({ text }: { text: any }) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <section className="pt-40 pb-32 px-4">
      <div className="container mx-auto text-center">
        <div className="flex flex-col items-center justify-center mb-8">
          <motion.img 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            src="/lovable-uploads/141a3478-0592-4bd5-b6a3-9c4bbb9462a6.png" 
            alt="Fursan Najd Logo" 
            className="h-28 w-auto mb-6"
          />
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-tajawal font-bold text-white leading-tight"
          >
            <span className="bg-gradient-to-r from-white to-[#33C3F0] bg-clip-text text-transparent">
              {text.hero.title}
            </span>
          </motion.h1>
        </div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-100 font-tajawal max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          {text.hero.subtitle}
        </motion.p>
        <NewsTicker />
      </div>
    </section>
  );
};
