
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface NavbarLogoProps {
  text: string;
  isEnglish: boolean;
}

export const NavbarLogo = ({ text }: NavbarLogoProps) => {
  return (
    <Link to="/">
      <motion.div 
        className="flex items-center"
        whileHover={{ scale: 1.03 }}
      >
        <img 
          src="/assets/logo.png" 
          alt="Fursan Najd Logo" 
          className="h-16 w-auto" 
        />
        <span className="text-xl font-bold text-primary ml-2 font-tajawal">
          {text}
        </span>
      </motion.div>
    </Link>
  );
};
