
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

export const ServiceCard = ({ title, description, icon, onClick }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all border border-white/20 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6 mx-auto transform transition-transform hover:rotate-12">
        {icon}
      </div>
      <h3 className="text-2xl font-tajawal font-bold text-primary mb-4 text-center">{title}</h3>
      <p className="text-gray-600 font-tajawal text-center leading-relaxed">{description}</p>
    </motion.div>
  );
};
