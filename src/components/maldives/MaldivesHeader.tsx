
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface MaldivesHeaderProps {
  title: string;
  subtitle: string;
}

export const MaldivesHeader = ({ title, subtitle }: MaldivesHeaderProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-16"
    >
      <h1 className="text-4xl md:text-5xl text-primary font-tajawal mb-6 py-0 my-[61px] font-bold">
        {title}
      </h1>
      <p className="text-xl text-gray-600 font-tajawal my-0">
        {subtitle}
      </p>
    </motion.div>
  );
};
