
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
  bgImage?: string;
  price?: string;
}

export const ServiceCard = ({ 
  title, 
  description, 
  icon, 
  onClick, 
  bgImage,
  price 
}: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="relative bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all border border-white/20 cursor-pointer h-full"
      onClick={onClick}
    >
      {bgImage && (
        <div 
          className="absolute inset-0 rounded-xl opacity-20 hover:opacity-30 transition-opacity"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
      <div className="relative z-10">
        <div className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6 mx-auto transform transition-transform hover:rotate-12">
          {icon}
        </div>
        <h3 className="text-2xl font-tajawal font-bold text-primary mb-4 text-center">{title}</h3>
        <p className="text-gray-600 font-tajawal text-center leading-relaxed mb-4">{description}</p>
        {price && (
          <p className="text-xl font-bold text-accent text-center">{price}</p>
        )}
      </div>
    </motion.div>
  );
};
