
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { LanguageContext } from "../../App";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Hotel, Star, Plane, Coffee, Calendar, MapPin, DollarSign, Compass, Car, Building, MapIcon } from "lucide-react";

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
    console.log("Package link:", pkg.link);
    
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

  // Function to render description lines with appropriate icons
  const renderDescription = () => {
    const descLines = pkg.description.split('\n');
    
    return descLines.map((line, index) => {
      // Determine which icon to use based on content
      let icon = null;
      
      if (line.toLowerCase().includes("أيام") || line.toLowerCase().includes("مدة") || line.toLowerCase().includes("days")) {
        icon = <Calendar className="h-4 w-4 text-[#33C3F0]" />;
      } else if (line.toLowerCase().includes("نجوم") || line.toLowerCase().includes("star")) {
        icon = <Star className="h-4 w-4 text-yellow-400" />;
      } else if (line.toLowerCase().includes("إفطار") || line.toLowerCase().includes("افطار") || line.toLowerCase().includes("breakfast")) {
        icon = <Coffee className="h-4 w-4 text-[#33C3F0]" />;
      } else if (line.toLowerCase().includes("سيارة") || line.toLowerCase().includes("استقبال") || line.toLowerCase().includes("توصيل") || line.toLowerCase().includes("airport") || line.toLowerCase().includes("transfer")) {
        icon = <Plane className="h-4 w-4 text-[#33C3F0]" />;
      } else if (line.toLowerCase().includes("فندق") || line.toLowerCase().includes("hotel")) {
        icon = <Building className="h-4 w-4 text-[#33C3F0]" />;
      } else if (line.toLowerCase().includes("سياحية") || line.toLowerCase().includes("جولات") || line.toLowerCase().includes("tour")) {
        icon = <MapIcon className="h-4 w-4 text-[#33C3F0]" />;
      } else if (line.toLowerCase().includes("ضريبة") || line.toLowerCase().includes("tax")) {
        icon = <DollarSign className="h-4 w-4 text-[#33C3F0]" />;
      } else if (line.toLowerCase().includes("سياره خاصه") || line.toLowerCase().includes("private car")) {
        icon = <Car className="h-4 w-4 text-[#33C3F0]" />;
      } else {
        icon = <Compass className="h-4 w-4 text-[#33C3F0]" />;
      }
      
      return (
        <motion.div 
          key={index} 
          className="flex items-center gap-2 mb-2 rtl:text-right ltr:text-left"
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          {icon && (
            <span className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#33C3F0]/10">
              {icon}
            </span>
          )}
          <span className="text-gray-600 font-tajawal text-sm font-medium whitespace-normal">
            {line.replace(/- أيقونة [^:]*/g, '').trim()}
          </span>
        </motion.div>
      );
    });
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

  const imageVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 }
    },
    initial: {
      scale: 1,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      variants={cardVariants}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white/90 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-100 h-full flex flex-col shadow-md hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img 
          variants={imageVariants}
          src={imageError ? "/placeholder.svg" : pkg.image} 
          alt={pkg.title}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent hover:opacity-100 transition-opacity duration-300" />
        {pkg.price && (
          <div className="absolute bottom-2 right-2 bg-[#33C3F0] text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            {pkg.price}
          </div>
        )}
        
        <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm text-[#33C3F0] px-2 py-1 rounded-full text-xs font-medium shadow-sm flex items-center gap-1">
          <Plane className="h-3 w-3" />
          <span>{isEnglish ? "Travel Package" : "باقة سفر"}</span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-tajawal font-bold text-primary mb-3">
          {pkg.title}
        </h3>
        <div className="mb-4 space-y-1.5 flex-grow">
          {renderDescription()}
        </div>
        <div className="pt-3 border-t border-gray-100">
          <Button 
            onClick={handleClick}
            variant="outline" 
            size="sm" 
            className="w-full font-tajawal bg-gradient-to-r from-[#33C3F0] to-blue-500 text-white border-transparent hover:from-[#33C3F0] hover:to-blue-600 hover:text-white"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
