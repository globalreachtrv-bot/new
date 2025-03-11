
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { LanguageContext } from "../../App";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock } from "lucide-react";
import { PackageDescriptionList } from "./package-card/PackageDescriptionList";
import { PackageImageSection } from "./package-card/PackageImageSection";

interface Package {
  title: string;
  price?: string;
  description: string;
  image: string;
  link?: string;
}

interface PackageCardProps {
  package: Package;
  onClick?: () => void;
  buttonText: string;
}

export const PackageCard = ({ package: pkg, onClick, buttonText }: PackageCardProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    console.log("Package clicked:", pkg.title);
    if (pkg.link) {
      console.log("Navigating to:", pkg.link);
      navigate(pkg.link);
    } else if (onClick) {
      onClick();
    }
  };

  const handleImageError = () => {
    console.error("Failed to load image:", pkg.image);
    setImageError(true);
  };

  const cardVariants = {
    hover: {
      y: -5,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
    initial: {
      y: 0,
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      variants={cardVariants}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white/95 rounded-xl overflow-hidden border border-gray-100 h-full flex flex-col shadow-md hover:shadow-xl transition-all duration-300"
      style={{ direction: isEnglish ? 'ltr' : 'rtl' }}
    >
      <PackageImageSection 
        image={imageError ? "/placeholder.svg" : pkg.image}
        title={pkg.title}
        onImageError={handleImageError}
        isHovered={isHovered}
        isEnglish={isEnglish}
      />
      
      <div className="p-4 flex flex-col flex-grow">
        {pkg.price && (
          <div className="mb-3 -mt-1 bg-[#ea384c]/10 text-[#ea384c] px-3 py-1.5 rounded-md text-sm font-bold inline-flex items-center gap-1.5 w-fit">
            <Clock className="h-4 w-4" />
            {pkg.price}
          </div>
        )}
        
        <PackageDescriptionList 
          description={pkg.description} 
          isRightToLeft={!isEnglish}
        />
        
        <div className="pt-3 border-t border-gray-100 mt-auto">
          <Button 
            onClick={handleClick}
            variant="outline" 
            size="sm" 
            className="w-full font-tajawal bg-[#ea384c] hover:bg-[#ea384c]/90 text-white border-transparent hover:text-white transition-all"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
