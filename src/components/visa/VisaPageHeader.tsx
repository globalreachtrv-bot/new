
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
      <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
        {title} - {visaType?.split('-').join(' ').toUpperCase()}
      </h1>
    </motion.div>
  );
};
