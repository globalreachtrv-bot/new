
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface NavbarLogoProps {
  text: string;
  isEnglish: boolean;
}

export const NavbarLogo = ({ text, isEnglish }: NavbarLogoProps) => {
  // In Arabic mode, we'll show "فرسان نجد للسفر والسياحة" instead of the full company name
  const displayText = isEnglish ? text : "فرسان نجد للسفر والسياحة";
  
  return (
    <Link to="/" className="flex flex-row-reverse items-center gap-2 md:gap-4">
      <motion.img 
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        src="/lovable-uploads/141a3478-0592-4bd5-b6a3-9c4bbb9462a6.png" 
        alt="Fursan Najd Logo" 
        className="h-14 w-auto"
      />
      <motion.h1 
        className="text-lg md:text-2xl font-tajawal font-bold bg-gradient-to-r from-[#33C3F0] to-[#2B4C7E] bg-clip-text text-transparent hidden md:block"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.2 }}
      >
        {displayText}
      </motion.h1>
    </Link>
  );
};
