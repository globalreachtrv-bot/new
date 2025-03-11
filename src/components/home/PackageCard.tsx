
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { LanguageContext } from "../../App";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Hotel, 
  Star, 
  Plane, 
  Coffee, 
  Car, 
  Calendar, 
  MapPin, 
  UserRound, 
  Compass,
  Building,
  Utensils,
  Clock,
  Tag
} from "lucide-react";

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

  // Function to render description lines with appropriate icons
  const renderDescription = () => {
    if (!pkg.description) return null;
    
    const descLines = pkg.description.split('\n').filter(line => line.trim() !== '');
    
    return descLines.map((line, index) => {
      // Determine which icon to use based on content
      let icon = null;
      const iconColor = "#33C3F0";
      
      if (line.toLowerCase().includes("days") || line.toLowerCase().includes("ايام")) {
        icon = <Calendar className="h-4 w-4" style={{ color: iconColor }} />;
      } else if (line.toLowerCase().includes("hotel") || line.toLowerCase().includes("فنادق") || line.toLowerCase().includes("فندق")) {
        icon = <Hotel className="h-4 w-4" style={{ color: iconColor }} />;
      } else if (line.toLowerCase().includes("star") || line.toLowerCase().includes("نجوم")) {
        icon = <Star className="h-4 w-4 text-yellow-400" />;
      } else if (line.toLowerCase().includes("breakfast") || line.toLowerCase().includes("إفطار") || line.toLowerCase().includes("افطار")) {
        icon = <Utensils className="h-4 w-4" style={{ color: iconColor }} />;
      } else if (line.toLowerCase().includes("airport") || line.toLowerCase().includes("transfer") || line.toLowerCase().includes("car") || 
                 line.toLowerCase().includes("استقبال") || line.toLowerCase().includes("توصيل") || line.toLowerCase().includes("سيارة") ||
                 line.toLowerCase().includes("خدمة")) {
        icon = <Car className="h-4 w-4" style={{ color: iconColor }} />;
      } else if (line.toLowerCase().includes("tour") || line.toLowerCase().includes("جولات")) {
        icon = <Compass className="h-4 w-4" style={{ color: iconColor }} />;
      } else if (line.toLowerCase().includes("guide") || line.toLowerCase().includes("مرشد")) {
        icon = <UserRound className="h-4 w-4" style={{ color: iconColor }} />;
      } else if (line.toLowerCase().includes("tax") || line.toLowerCase().includes("ضريبة")) {
        icon = <Tag className="h-4 w-4" style={{ color: iconColor }} />;
      } else if (line.toLowerCase().includes("flight") || line.toLowerCase().includes("طيران") || line.toLowerCase().includes("تذاكر")) {
        icon = <Plane className="h-4 w-4" style={{ color: iconColor }} />;
      } else if (line.toLowerCase().includes("resort") || line.toLowerCase().includes("منتجع")) {
        icon = <Building className="h-4 w-4" style={{ color: iconColor }} />;
      } else {
        icon = <Compass className="h-4 w-4" style={{ color: iconColor }} />;
      }
      
      return (
        <motion.div 
          key={index} 
          className="flex items-start gap-2 mb-2"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: index * 0.05 }}
        >
          {icon && (
            <span className="flex-shrink-0 mt-1">
              {icon}
            </span>
          )}
          <span className={`text-gray-700 font-tajawal text-sm ${isEnglish ? 'text-left' : 'text-right'}`}>
            {line.replace(/^- /, '')}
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
      className="bg-white rounded-xl overflow-hidden border border-gray-100 h-full flex flex-col shadow-md hover:shadow-xl transition-all duration-300"
      style={{ direction: isEnglish ? 'ltr' : 'rtl' }}
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img 
          variants={imageVariants}
          src={imageError ? "/placeholder.svg" : pkg.image} 
          alt={pkg.title}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        
        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[#33C3F0] px-2 py-1 rounded-full text-xs font-medium shadow-sm flex items-center gap-1">
          <Plane className="h-3 w-3" />
          <span>{isEnglish ? "Travel Package" : "باقة سفر"}</span>
        </div>
        
        {pkg.title && (
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <h3 className="text-lg font-tajawal font-bold text-white mb-0 line-clamp-2">
              {pkg.title}
            </h3>
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        {pkg.price && (
          <div className="mb-3 -mt-1 bg-[#33C3F0]/10 text-[#33C3F0] px-3 py-1.5 rounded-md text-sm font-bold inline-flex items-center gap-1.5 w-fit">
            <Clock className="h-4 w-4" />
            {pkg.price}
          </div>
        )}
        
        <div className="mb-4 flex-grow">
          {renderDescription()}
        </div>
        
        <div className="pt-3 border-t border-gray-100">
          <Button 
            onClick={handleClick}
            variant="outline" 
            size="sm" 
            className="w-full font-tajawal bg-[#33C3F0] hover:bg-[#2BB4DE] text-white border-transparent hover:text-white transition-all"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
