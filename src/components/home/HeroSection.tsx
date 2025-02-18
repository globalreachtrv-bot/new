
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { NewsTicker } from "./NewsTicker";
import { PromotionalBanner } from "../announcements/PromotionalBanner";
import { VisaNewsTicker } from "../announcements/VisaNewsTicker";

export const HeroSection = ({ text }: { text: any }) => {
  const { isEnglish } = useContext(LanguageContext);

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
        <NewsTicker />
        <PromotionalBanner text="عروض الخطوط السعودية إلى دبي - أسعار تبدأ من 700 ريال" />
        <VisaNewsTicker />
      </div>
    </section>
  );
};
