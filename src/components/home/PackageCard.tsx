
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { LanguageContext } from "../../App";
import { useContext } from "react";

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

  const handleClick = () => {
    if (pkg.link) {
      window.location.href = pkg.link;
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="bg-white/80 backdrop-blur-sm rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all border border-white/20"
    >
      <div className="relative h-48">
        <img 
          src={pkg.image} 
          alt={pkg.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-tajawal font-bold text-primary mb-2">{pkg.title}</h3>
        <p className="text-gray-600 font-tajawal mb-4">{pkg.description}</p>
        {pkg.price && <p className="text-accent font-tajawal font-bold mb-4">{pkg.price}</p>}
        <Button 
          onClick={handleClick}
          className="w-full font-tajawal"
        >
          {buttonText}
        </Button>
      </div>
    </motion.div>
  );
};
