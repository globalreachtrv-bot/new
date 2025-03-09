
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { LanguageContext } from "../../App";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Hotel, Star, Plane, Coffee, Car, Calendar, MapPin, DollarSign } from "lucide-react";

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
        icon = <Calendar className="h-4 w-4 text-accent" />;
      } else if (line.toLowerCase().includes("نجوم") || line.toLowerCase().includes("star")) {
        icon = <Star className="h-4 w-4 text-yellow-400" />;
      } else if (line.toLowerCase().includes("إفطار") || line.toLowerCase().includes("breakfast")) {
        icon = <Coffee className="h-4 w-4 text-accent" />;
      } else if (line.toLowerCase().includes("سيارة") || line.toLowerCase().includes("استقبال") || line.toLowerCase().includes("airport") || line.toLowerCase().includes("transfer")) {
        icon = <Car className="h-4 w-4 text-accent" />;
      } else if (line.toLowerCase().includes("فندق") || line.toLowerCase().includes("hotel")) {
        icon = <Hotel className="h-4 w-4 text-accent" />;
      } else if (line.toLowerCase().includes("سياحية") || line.toLowerCase().includes("جولات") || line.toLowerCase().includes("tour")) {
        icon = <MapPin className="h-4 w-4 text-accent" />;
      } else if (line.toLowerCase().includes("ضريبة") || line.toLowerCase().includes("tax")) {
        icon = <DollarSign className="h-4 w-4 text-accent" />;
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
            <span className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-gray-100">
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
      y: -10,
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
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
      className="bg-white/90 backdrop-blur-sm rounded-xl overflow-hidden border border-white/30 h-full flex flex-col transition-all"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img 
          variants={imageVariants}
          src={imageError ? "/placeholder.svg" : pkg.image} 
          alt={pkg.title}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <motion.h3 
          className="text-xl font-tajawal font-bold text-primary mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {pkg.title}
        </motion.h3>
        <div className="mb-4 flex-grow">
          {renderDescription()}
        </div>
        <motion.div 
          className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {pkg.price && (
            <p className="text-accent font-tajawal font-bold text-lg">
              {pkg.price}
            </p>
          )}
          <Button 
            onClick={handleClick}
            className="font-tajawal bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transition-all duration-300 transform hover:scale-105"
          >
            {buttonText}
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
};
