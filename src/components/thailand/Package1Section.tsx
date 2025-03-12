
import { motion } from "framer-motion";
import { HotelTimeline } from "./HotelTimeline";
import { PackageFeatures } from "./PackageFeatures";
import { HotelSection } from "./HotelSection";
import { ThailandContentType } from "./ThailandContent";

interface Package1SectionProps {
  text: ThailandContentType;
  isEnglish: boolean;
}

export const Package1Section = ({ text, isEnglish }: Package1SectionProps) => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-white text-center font-tajawal relative inline-block mx-auto w-full">
        <span className="relative z-10">{text.subtitle}</span>
        <motion.span 
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-green-500 to-[#33C3F0] rounded-full" 
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        />
      </h2>
      
      <PackageFeatures features={text.features}>
        <div className="md:col-span-3">
          <HotelTimeline />
        </div>
      </PackageFeatures>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white/5 backdrop-blur-sm rounded-xl p-8"
      >
        <HotelSection 
          title={isEnglish ? "5-Star Luxury Hotels" : "فنادق فاخرة 5 نجوم"} 
          hotels={text.hotels} 
          isEnglish={isEnglish} 
        />
      </motion.div>
    </div>
  );
};
