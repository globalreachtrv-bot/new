
import { motion } from "framer-motion";
import { Plane } from "lucide-react";

interface PackageImageSectionProps {
  image: string;
  title: string;
  onImageError: () => void;
  isHovered: boolean;
  isEnglish: boolean;
}

export const PackageImageSection = ({ 
  image, 
  title, 
  onImageError, 
  isHovered,
  isEnglish
}: PackageImageSectionProps) => {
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
    <div className="relative h-48 overflow-hidden group">
      <motion.img 
        variants={imageVariants}
        src={image} 
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        onError={onImageError}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      
      <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[#ea384c] px-2 py-1 rounded-full text-xs font-medium shadow-sm flex items-center gap-1">
        <Plane className="h-3 w-3" />
        <span>{isEnglish ? "Travel Package" : "باقة سفر"}</span>
      </div>
      
      {title && (
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
          <h3 className="text-lg font-tajawal font-bold text-white mb-0 line-clamp-2">
            {title}
          </h3>
        </div>
      )}
    </div>
  );
};
