
import { motion } from "framer-motion";

interface VisaPageHeaderProps {
  visaType: string | undefined;
  isEnglish: boolean;
}

export const VisaPageHeader = ({ visaType, isEnglish }: VisaPageHeaderProps) => {
  const title = isEnglish ? "Visa Application" : "طلب تأشيرة";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-12"
    >
      <h1 className="text-4xl font-tajawal font-bold mb-4">
        <span className="bg-gradient-to-r from-primary to-[#33C3F0] bg-clip-text text-transparent">
          {title} - {visaType?.split('-').join(' ').toUpperCase()}
        </span>
      </h1>
      <div className="w-32 h-1 bg-gradient-to-r from-primary to-[#33C3F0] mx-auto rounded-full"></div>
    </motion.div>
  );
};
