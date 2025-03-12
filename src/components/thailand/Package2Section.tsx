
import { motion } from "framer-motion";
import { Car, Hotel, Coffee, MapPin } from "lucide-react";
import { HotelTimelinePackage2 } from "./HotelTimelinePackage2";
import { PackageFeatures } from "./PackageFeatures";
import { HotelSection } from "./HotelSection";
import { ThailandContentType } from "./ThailandContent";

interface Package2SectionProps {
  text: ThailandContentType;
  isEnglish: boolean;
}

export const Package2Section = ({ text, isEnglish }: Package2SectionProps) => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-white text-center font-tajawal relative inline-block mx-auto w-full">
        <span className="relative z-10">{text.subtitle2}</span>
        <motion.span 
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#33C3F0] to-purple-500 rounded-full" 
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        />
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {text.additionalFeatures.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 backdrop-blur-sm p-4 rounded-lg flex items-center gap-3 hover:bg-white/15 transition-colors duration-300"
          >
            {index === 0 && <Car className="h-5 w-5 text-green-400" />}
            {index === 1 && <Hotel className="h-5 w-5 text-purple-400" />}
            {index === 2 && <Coffee className="h-5 w-5 text-amber-400" />}
            {index === 3 && <MapPin className="h-5 w-5 text-red-400" />}
            <span className="text-white font-tajawal">{feature}</span>
          </motion.div>
        ))}
      </div>
      
      <PackageFeatures features={text.features}>
        <div className="md:col-span-3">
          <HotelTimelinePackage2 />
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
          title={isEnglish ? "4-Star Comfortable Hotels" : "فنادق مريحة 4 نجوم"} 
          hotels={text.fourStarHotels} 
          isEnglish={isEnglish}
        />
      </motion.div>
    </div>
  );
};
