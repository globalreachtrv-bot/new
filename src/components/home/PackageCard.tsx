
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { LanguageContext } from "../../App";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Hotel, Star, Plane, Coffee, Car, Calendar } from "lucide-react";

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

  // Function to format description with HTML content including icons
  const renderDescription = () => {
    const descLines = pkg.description.split('\n');
    
    return descLines.map((line, index) => {
      // Process the line for icon components by using dangerouslySetInnerHTML
      const processedLine = line
        .replace(/<Hotel/g, "&lt;Hotel")
        .replace(/<Star/g, "&lt;Star")
        .replace(/<Coffee/g, "&lt;Coffee")
        .replace(/<Car/g, "&lt;Car")
        .replace(/<Calendar/g, "&lt;Calendar")
        .replace(/<Plane/g, "&lt;Plane");
        
      return (
        <p key={index} className="text-gray-600 font-tajawal mb-1 flex items-center">
          {line.includes("<Hotel") ? <Hotel className="w-4 h-4 mr-2 text-primary" /> : null}
          {line.includes("<Star") ? <Star className="w-4 h-4 mr-2 text-primary" /> : null}
          {line.includes("<Coffee") ? <Coffee className="w-4 h-4 mr-2 text-primary" /> : null}
          {line.includes("<Car") ? <Car className="w-4 h-4 mr-2 text-primary" /> : null}
          {line.includes("<Calendar") ? <Calendar className="w-4 h-4 mr-2 text-primary" /> : null}
          {line.includes("<Plane") ? <Plane className="w-4 h-4 mr-2 text-primary" /> : null}
          
          <span dangerouslySetInnerHTML={{ 
            __html: line
              .replace(/<Hotel.*?\/>/g, "")
              .replace(/<Star.*?\/>/g, "")
              .replace(/<Coffee.*?\/>/g, "")
              .replace(/<Car.*?\/>/g, "")
              .replace(/<Calendar.*?\/>/g, "")
              .replace(/<Plane.*?\/>/g, "")
          }} />
        </p>
      );
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="bg-white/80 backdrop-blur-sm rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all border border-white/20 h-full flex flex-col"
    >
      <div className="relative h-48">
        <img 
          src={imageError ? "/placeholder.svg" : pkg.image} 
          alt={pkg.title}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-tajawal font-bold text-primary mb-2">{pkg.title}</h3>
        <div className="mb-4 flex-grow">
          {renderDescription()}
        </div>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          {pkg.price && <p className="text-accent font-tajawal font-bold text-lg">{pkg.price}</p>}
          <Button 
            onClick={handleClick}
            className="font-tajawal bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
