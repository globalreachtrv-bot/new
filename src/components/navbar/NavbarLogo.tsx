
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface NavbarLogoProps {
  text: string;
  isEnglish: boolean;
}

export const NavbarLogo = ({ text, isEnglish }: NavbarLogoProps) => {
  const displayText = isEnglish ? text : "فرسان نجد للسفر والسياحة";
  
  return (
    <Link to="/" className="flex flex-row-reverse items-center gap-2 md:gap-4">
      <motion.h1 
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.2 }}
        className="text-lg md:text-2xl font-tajawal font-bold bg-gradient-to-r from-[#33C3F0] to-[#2B4C7E] bg-clip-text text-transparent"
      >
        {displayText}
      </motion.h1>
    </Link>
  );
};
