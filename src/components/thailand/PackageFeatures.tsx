
import { ReactNode } from "react";
import { Car, Hotel, Coffee, PlaneTakeoff } from "lucide-react";
import { motion } from "framer-motion";

interface PackageFeaturesProps {
  features: string[];
  children?: ReactNode;
}

export const PackageFeatures = ({ features, children }: PackageFeaturesProps) => {
  const icons = [
    <Car className="w-8 h-8 text-green-400" />,
    <PlaneTakeoff className="w-8 h-8 text-green-400" />,
    <Hotel className="w-8 h-8 text-green-400" />,
    <Coffee className="w-8 h-8 text-green-400" />
  ];

  return (
    <div className="mb-12">
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.1 }}
      >
        {features.map((feature, index) => (
          <motion.div 
            key={index} 
            className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
          >
            <div className="flex flex-col items-center gap-4 text-center">
              {icons[index]}
              <p className="text-white font-tajawal">{feature}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      {children && (
        <div className="mt-10">
          {children}
        </div>
      )}
    </div>
  );
};
