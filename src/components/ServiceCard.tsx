
import { motion } from "framer-motion";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

export const ServiceCard = ({ title, description, icon, onClick }: ServiceCardProps) => {
  const navigate = useNavigate();
  const [iconError, setIconError] = useState(false);

  const handleClick = () => {
    console.log('ServiceCard clicked:', title);
    if (title === "Special Requests" || title === "طلبات خاصة") {
      navigate('/special-requests');
    } else if (title === "Cruise Trips" || title === "رحلات كروز") {
      navigate('/cruise');
    } else if (title === "Travel Packages" || title === "الباقات السياحية") {
      navigate('/package');
    } else {
      onClick?.();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      onClick={handleClick}
      className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all border border-white/20 cursor-pointer flex flex-col h-full"
    >
      <div className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6 mx-auto transform transition-transform hover:rotate-12">
        {icon}
      </div>
      <h3 className="text-2xl font-tajawal font-bold text-primary mb-4 text-center">{title}</h3>
      <p className="text-gray-600 font-tajawal text-center leading-relaxed mb-6 flex-grow">{description}</p>
      <div className="mt-auto text-center">
        <span className="inline-block px-4 py-2 border-2 border-accent/20 rounded-lg text-accent font-tajawal text-sm hover:bg-accent/10 transition-colors">
          {title === "Car Rental" || title === "تأجير السيارات" 
            ? (title === "Car Rental" ? "Click here" : "اضغط هنا")
            : title === "Special Requests" || title === "طلبات خاصة"
            ? (title === "Special Requests" ? "Click here" : "اضغط هنا")
            : title === "Cruise Trips" || title === "رحلات كروز"
            ? (title === "Cruise Trips" ? "Click here" : "اضغط هنا")
            : title === "Visas" || title === "التأشيرات"
            ? (title === "Visas" ? "Click here" : "اضغط هنا")
            : title === "Travel Packages" || title === "الباقات السياحية"
            ? (title === "Travel Packages" ? "Click here" : "اضغط هنا")
            : ""}
        </span>
      </div>
    </motion.div>
  );
};
