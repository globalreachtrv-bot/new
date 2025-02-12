
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const ServiceCard = ({ title, description, icon }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
    >
      <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-tajawal font-bold text-primary mb-2">{title}</h3>
      <p className="text-gray-600 font-tajawal">{description}</p>
    </motion.div>
  );
};
