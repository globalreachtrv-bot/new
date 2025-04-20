
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  text: string;
}

interface FeaturesProps {
  features: Feature[];
}

export const Features = ({ features }: FeaturesProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white/95 p-4 rounded-xl shadow-lg text-center"
        >
          <feature.icon className="w-8 h-8 mx-auto mb-2 text-accent" />
          <p className="font-tajawal text-gray-700">{feature.text}</p>
        </motion.div>
      ))}
    </div>
  );
};
