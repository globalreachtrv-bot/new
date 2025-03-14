
import { Hotel } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { motion } from "framer-motion";

export const HotelTimelinePackage2 = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  const timelineItems = [
    {
      name: isEnglish ? "VILLA TANTAWAN RESORT AND SPA" : "فيلا تانتاوان ريزورت آند سبا",
      nights: "5",
      color: "orange"
    },
    {
      name: isEnglish ? "CENTARA GRAND BEACH RESORT & VILLAS KRABI" : "سنتارا جراند بيتش ريزورت وفيلات كرابي",
      nights: "3",
      color: "cyan"
    },
    {
      name: isEnglish ? "AVANI+ RIVERSIDE BANGKOK HOTEL" : "أفاني+ ريفرسايد بانكوك هوتيل",
      nights: "2",
      color: "orange"
    }
  ];
  
  return (
    <motion.div 
      className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl"
      whileHover={{ boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="bg-gradient-to-r from-green-700/90 to-green-600/90 text-white font-bold text-center py-4 px-4">
        <motion.h3 
          className="text-lg md:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {isEnglish ? "PACKAGE 2: LUXURY THAILAND EXPERIENCE" : "باكج 2: تجربة تايلاند الفاخرة"}
        </motion.h3>
      </div>
      
      <div className="p-6 space-y-5">
        {timelineItems.map((item, index) => (
          <motion.div 
            key={index} 
            className="flex items-center gap-4"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <div className="flex-shrink-0 relative">
              <div className={`w-12 h-12 bg-${item.color}-500/80 rounded-full flex items-center justify-center shadow-md`}>
                <Hotel className="w-6 h-6 text-white" />
              </div>
              <div className={`absolute top-0 right-0 w-6 h-6 bg-${item.color}-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm border border-white/30`}>
                {index + 1}
              </div>
            </div>
            
            <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 flex-1 border border-white/10 hover:bg-white/20 transition-all duration-300">
              <div className="font-semibold text-white text-lg">
                {item.name}
              </div>
              <div className="flex justify-between text-sm mt-2">
                <div className="font-medium text-green-300">
                  {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
                </div>
                <div className="text-right flex flex-col items-center">
                  <div className="text-gray-300 text-sm">
                    {isEnglish ? "Nights" : "عدد الليالي"}
                  </div>
                  <div className="font-bold text-center text-white text-lg bg-green-800/50 px-3 py-1 rounded-full mt-1">
                    {item.nights}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Package price */}
        <motion.div 
          className="bg-gradient-to-r from-white/15 via-cyan-500/20 to-white/15 backdrop-blur-sm p-4 rounded-full mt-8 border border-white/20 shadow-inner"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ boxShadow: "0 0 15px rgba(6, 182, 212, 0.3)" }}
        >
          <div className="flex items-center justify-center gap-3">
            <div className="text-white font-medium">
              {isEnglish ? "Package Price" : "سعر الباكج"}
            </div>
            <div className="flex items-center">
              <span className="font-bold text-green-300 text-xl">10,862 ريال</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
