
import { motion } from "framer-motion";
import { Car, Hotel, Coffee, MapPin, Plane, Utensils, CalendarDays, Palmtree } from "lucide-react";
import { HotelTimelinePackage2 } from "./HotelTimelinePackage2";
import { PackageFeatures } from "./PackageFeatures";
import { HotelSection } from "./HotelSection";
import { ThailandContentType } from "./ThailandContent";

interface Package2SectionProps {
  text: ThailandContentType;
  isEnglish: boolean;
}

export const Package2Section = ({
  text,
  isEnglish
}: Package2SectionProps) => {
  return (
    <div className="space-y-12">
      <div className="flex items-center justify-center gap-4 mb-6">
        <motion.div 
          className="h-1 bg-gradient-to-r from-transparent via-[#33C3F0] to-transparent rounded-full flex-grow max-w-xs"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
        <div className="bg-[#33C3F0]/20 p-3 rounded-full backdrop-blur-sm border border-[#33C3F0]/30">
          <Palmtree className="w-8 h-8 text-[#33C3F0]" />
        </div>
        <motion.div 
          className="h-1 bg-gradient-to-r from-[#33C3F0] via-transparent to-transparent rounded-full flex-grow max-w-xs"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
      </div>
      
      <motion.h2 
        className="text-3xl font-bold text-white text-center font-tajawal relative inline-block mx-auto w-full mb-10"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="relative z-10">{text.subtitle2}</span>
        <motion.span 
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#33C3F0] to-purple-500 rounded-full" 
          initial={{
            scaleX: 0,
            originX: 0
          }} 
          whileInView={{
            scaleX: 1
          }} 
          viewport={{
            once: true
          }} 
          transition={{
            delay: 0.5,
            duration: 0.8
          }} 
        />
      </motion.h2>

      {/* Feature Cards Section with improved styling */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, staggerChildren: 0.1 }}
      >
        {text.additionalFeatures.map((feature, index) => {
          const icons = [
            { bg: "bg-purple-500/30", icon: <Car className="w-7 h-7 text-purple-400" /> },
            { bg: "bg-blue-500/30", icon: <Hotel className="w-7 h-7 text-blue-400" /> },
            { bg: "bg-green-500/30", icon: <Utensils className="w-7 h-7 text-green-400" /> },
            { bg: "bg-orange-500/30", icon: <MapPin className="w-7 h-7 text-orange-400" /> }
          ];
          
          return (
            <motion.div 
              key={index} 
              className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:shadow-lg hover:border-white/40 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.2)" }}
            >
              <div className="flex flex-col items-center gap-4 text-center">
                <div className={icons[index].bg + " p-3 rounded-full"}>
                  {icons[index].icon}
                </div>
                <p className="text-white font-tajawal text-lg">{feature}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <PackageFeatures features={text.features}>
          <div className="md:col-span-3">
            <HotelTimelinePackage2 />
          </div>
        </PackageFeatures>
      </motion.div>

      <motion.div 
        initial={{
          opacity: 0,
          y: 20
        }} 
        whileInView={{
          opacity: 1,
          y: 0
        }} 
        viewport={{
          once: true
        }} 
        transition={{
          duration: 0.6
        }} 
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 shadow-xl"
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
