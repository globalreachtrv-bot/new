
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
      
      if (line.includes("أيام") || line.includes("مدة") || line.includes("days")) {
        icon = <Calendar className="h-4 w-4 inline-block ml-1 rtl:ml-0 rtl:mr-1 text-accent" />;
      } else if (line.includes("نجوم") || line.includes("star")) {
        icon = <Star className="h-4 w-4 inline-block ml-1 rtl:ml-0 rtl:mr-1 text-yellow-400" />;
      } else if (line.includes("إفطار") || line.includes("breakfast")) {
        icon = <Coffee className="h-4 w-4 inline-block ml-1 rtl:ml-0 rtl:mr-1 text-accent" />;
      } else if (line.includes("سيارة") || line.includes("استقبال") || line.includes("airport") || line.includes("transfer")) {
        icon = <Car className="h-4 w-4 inline-block ml-1 rtl:ml-0 rtl:mr-1 text-accent" />;
      } else if (line.includes("فندق") || line.includes("hotel")) {
        icon = <Hotel className="h-4 w-4 inline-block ml-1 rtl:ml-0 rtl:mr-1 text-accent" />;
      } else if (line.includes("سياحية") || line.includes("tour")) {
        icon = <MapPin className="h-4 w-4 inline-block ml-1 rtl:ml-0 rtl:mr-1 text-accent" />;
      } else if (line.includes("ضريبة") || line.includes("tax")) {
        icon = <DollarSign className="h-4 w-4 inline-block ml-1 rtl:ml-0 rtl:mr-1 text-accent" />;
      }
      
      return (
        <div key={index} className="flex items-start mb-2">
          {icon && <span className="flex-shrink-0 mt-1">{icon}</span>}
          <span className="text-gray-600 font-tajawal ml-2 text-sm">{line}</span>
        </div>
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
        <h3 className="text-2xl font-tajawal font-bold text-primary mb-3">{pkg.title}</h3>
        <div className="mb-4 flex-grow">
          {renderDescription()}
        </div>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          {pkg.price && (
            <p className="text-accent font-tajawal font-bold text-lg">
              {pkg.price}
            </p>
          )}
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
