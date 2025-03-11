
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface NavbarLogoProps {
  text: string;
  isEnglish: boolean;
}

export const NavbarLogo = ({ text, isEnglish }: NavbarLogoProps) => {
  return (
    <Link to="/" className={`flex items-center gap-4 ${isEnglish ? "justify-end" : "justify-start"}`}>
      {!isEnglish && (
        <motion.h1 
          className="text-xl md:text-2xl font-tajawal font-bold bg-gradient-to-r from-[#33C3F0] to-[#2B4C7E] bg-clip-text text-transparent hidden md:block"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
        >
          {text}
        </motion.h1>
      )}
      <motion.img 
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png" 
        alt="Fursan Najd Logo" 
        className="h-14 w-auto"
      />
      {isEnglish && (
        <motion.h1 
          className="text-xl md:text-2xl font-tajawal font-bold bg-gradient-to-r from-[#33C3F0] to-[#2B4C7E] bg-clip-text text-transparent hidden md:block"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
        >
          {text}
        </motion.h1>
      )}
    </Link>
  );
};
