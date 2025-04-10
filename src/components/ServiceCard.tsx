
import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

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
    } else if (title === "Featured Hotels" || title === "فنادق مميزه") {
      navigate('/featured-hotels');
    } else {
      onClick?.();
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
      onClick={handleClick}
      className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/30 cursor-pointer flex flex-col h-full transition-all duration-300"
    >
      {image && !imageError ? (
        <div className="flex items-center justify-center mb-6 mx-auto overflow-hidden rounded-lg">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-40 object-cover rounded-lg transition-transform transform group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        </div>
      ) : (
        <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#33C3F0]/20 to-[#33C3F0]/10 rounded-full mb-6 mx-auto transform transition-transform group-hover:rotate-12">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-tajawal font-bold text-primary mb-4 text-center">{title}</h3>
      <p className="text-gray-600 font-tajawal text-center leading-relaxed mb-6 flex-grow">{description}</p>
      <motion.div 
        className="mt-auto text-center"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#33C3F0]/20 to-[#33C3F0]/10 rounded-lg text-[#33C3F0] font-tajawal font-medium text-sm hover:from-[#33C3F0]/30 hover:to-[#33C3F0]/20 transition-colors">
          {title === "Car Rental" || title === "تأجير السيارات" 
            ? (title === "Car Rental" ? "Book Now" : "احجز الآن")
            : title === "Special Requests" || title === "طلبات خاصة"
            ? (title === "Special Requests" ? "Request Now" : "اطلب الآن")
            : title === "Cruise Trips" || title === "رحلات كروز"
            ? (title === "Cruise Trips" ? "Explore Cruises" : "استكشف الرحلات")
            : title === "Visas" || title === "التأشيرات"
            ? (title === "Visas" ? "Apply Now" : "تقدم الآن")
            : title === "Featured Hotels" || title === "فنادق مميزه"
            ? (title === "Featured Hotels" ? "Browse Hotels" : "تصفح الفنادق")
            : title === "Travel Packages" || title === "الباقات السياحية"
            ? (title === "Travel Packages" ? "Explore Packages" : "استكشف الباقات")
            : ""}
        </span>
      </motion.div>
    </motion.div>
  );
};
