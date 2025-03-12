
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface NavbarLogoProps {
  text: string;
  isEnglish: boolean;
}

export const NavbarLogo = ({ text, isEnglish }: NavbarLogoProps) => {
  // In Arabic mode, we'll show "فرسان نجد" instead of the full company name
  const displayText = isEnglish ? text : "فرسان نجد";
  
  return (
    <Link to="/" className="flex items-center">
      <motion.h1 
        className="text-lg md:text-2xl font-tajawal font-bold bg-gradient-to-r from-[#33C3F0] to-[#2B4C7E] bg-clip-text text-transparent"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.2 }}
      >
        {displayText}
      </motion.h1>
    </Link>
  );
};
