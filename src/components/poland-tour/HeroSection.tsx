
import { motion } from "framer-motion";

interface HeroSectionProps {
  title: string;
  description: string;
}

export const HeroSection = ({ title, description }: HeroSectionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-16"
    >
      <h1 className="text-6xl font-tajawal font-bold text-white mb-8">
        {title}
      </h1>
      <p className="text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-tajawal">
        {description}
      </p>
    </motion.div>
  );
};
