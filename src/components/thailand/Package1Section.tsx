
import { motion } from "framer-motion";
import { HotelTimeline } from "./HotelTimeline";
import { PackageFeatures } from "./PackageFeatures";
import { HotelSection } from "./HotelSection";
import { ThailandContentType } from "./ThailandContent";
import { PalmTree } from "lucide-react";

interface Package1SectionProps {
  text: ThailandContentType;
  isEnglish: boolean;
}

export const Package1Section = ({ text, isEnglish }: Package1SectionProps) => {
  return (
    <div className="space-y-12">
      <div className="flex items-center justify-center gap-4 mb-6">
        <motion.div 
          className="h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent rounded-full flex-grow max-w-xs"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
        <div className="bg-green-500/20 p-3 rounded-full backdrop-blur-sm border border-green-500/30">
          <PalmTree className="w-8 h-8 text-green-400" />
        </div>
        <motion.div 
          className="h-1 bg-gradient-to-r from-green-400 via-transparent to-transparent rounded-full flex-grow max-w-xs"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
      </div>
      
      <motion.h2 
        className="text-3xl font-bold text-white text-center font-tajawal relative inline-block mx-auto w-full"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="relative z-10">{text.subtitle}</span>
        <motion.span 
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-green-500 to-[#33C3F0] rounded-full" 
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        />
      </motion.h2>
      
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
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 shadow-xl"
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
