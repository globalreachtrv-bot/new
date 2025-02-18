
import { Car, Hotel, Coffee, MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface FeaturesGridProps {
  features: string[];
}

export const FeaturesGrid = ({ features }: FeaturesGridProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            {index === 0 ? <Car className="w-8 h-8 text-purple-400" /> :
             index === 1 ? <Hotel className="w-8 h-8 text-purple-400" /> :
             index === 2 ? <Coffee className="w-8 h-8 text-purple-400" /> :
             <MapPin className="w-8 h-8 text-purple-400" />}
            <p className="text-lg text-white font-medium font-tajawal">{feature}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
