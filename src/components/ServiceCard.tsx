
import { motion } from "framer-motion";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
  image?: string;
}

export const ServiceCard = ({ title, description, icon, onClick, image }: ServiceCardProps) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    console.log('ServiceCard clicked:', title);
    if (title === "Special Requests" || title === "طلبات خاصة") {
      navigate('/special-requests');
    } else if (title === "Cruise Trips" || title === "رحلات كروز") {
      navigate('/cruise');
    } else if (title === "Travel Packages" || title === "الباقات السياحية") {
      navigate('/package');
    } else if (title === "Car Rental" || title === "تأجير السيارات") {
      navigate('/cars');
    } else {
      onClick?.();
    }
  };

  const getButtonText = () => {
    if (title === "Car Rental" || title === "تأجير السيارات") 
      return title === "Car Rental" ? "Book Now" : "احجز الآن";
    if (title === "Special Requests" || title === "طلبات خاصة")
      return title === "Special Requests" ? "Request Now" : "اطلب الآن";
    if (title === "Cruise Trips" || title === "رحلات كروز")
      return title === "Cruise Trips" ? "Explore Cruises" : "استكشف الرحلات";
    if (title === "Visas" || title === "التأشيرات")
      return title === "Visas" ? "Apply Now" : "تقدم الآن";
    if (title === "Travel Packages" || title === "الباقات السياحية")
      return title === "Travel Packages" ? "Explore Packages" : "استكشف الباقات";
    return "";
  };

  return (
    <motion.div
      whileHover={{ 
        y: -8,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" 
      }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/30 cursor-pointer flex flex-col h-full transition-all duration-300"
    >
      {image && !imageError ? (
        <div className="relative h-40 mb-6 mx-auto overflow-hidden rounded-lg">
          <motion.img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </div>
      ) : (
        <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#33C3F0]/20 to-[#33C3F0]/10 rounded-full mb-6 mx-auto">
          {icon}
        </div>
      )}
      
      <h3 className="text-xl font-tajawal font-bold text-primary mb-4 text-center">{title}</h3>
      <p className="text-gray-600 font-tajawal text-center leading-relaxed mb-6 flex-grow">{description}</p>
      
      <motion.button
        className="mt-auto py-2.5 px-4 bg-gradient-to-r from-[#33C3F0]/20 to-[#33C3F0]/10 rounded-lg text-[#33C3F0] font-tajawal font-medium text-sm hover:from-[#33C3F0]/30 hover:to-[#33C3F0]/20 transition-colors w-full"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {getButtonText()}
      </motion.button>
    </motion.div>
  );
};
