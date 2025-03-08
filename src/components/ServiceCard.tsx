
import { motion } from "framer-motion";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../App";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  price?: string;
  imageUrl?: string;
  onClick?: () => void;
}

export const ServiceCard = ({ title, description, icon, price, imageUrl, onClick }: ServiceCardProps) => {
  const navigate = useNavigate();
  const [iconError, setIconError] = useState(false);
  const { isEnglish } = useContext(LanguageContext);

  const handleClick = () => {
    console.log('ServiceCard clicked:', title);
    onClick?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      onClick={handleClick}
      className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all border border-white/20 cursor-pointer flex flex-col"
    >
      {imageUrl ? (
        <div className="flex items-center justify-center w-20 h-20 rounded-full overflow-hidden mb-6 mx-auto">
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover"
            onError={() => setIconError(true)}
          />
        </div>
      ) : (
        <div className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6 mx-auto transform transition-transform hover:rotate-12">
          {icon}
        </div>
      )}
      
      <h3 className="text-2xl font-tajawal font-bold text-primary mb-4 text-center">{title}</h3>
      <p className="text-gray-600 font-tajawal text-center leading-relaxed mb-6">{description}</p>
      
      {price && price !== '' && (
        <div className="mt-2 mb-4">
          <p className="text-center text-accent font-bold">{price}</p>
        </div>
      )}
      
      <div className="mt-auto text-center">
        <span className="inline-block px-4 py-2 border-2 border-accent/20 rounded-lg text-accent font-tajawal text-sm hover:bg-accent/10 transition-colors">
          {isEnglish ? "Click here" : "اضغط هنا"}
        </span>
      </div>
    </motion.div>
  );
};
