
import { PackageCard } from "./PackageCard";
import { motion } from "framer-motion";

interface Package {
  title: string;
  description: string;
  price?: string;
  image: string;
  link?: string;
}

interface PackageGridProps {
  title: string;
  packages: Package[];
  buttonText: string;
  className?: string;
  onPackageClick?: (packageTitle: string) => void;
}

export const PackageGrid = ({ title, packages, buttonText, className, onPackageClick }: PackageGridProps) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      } 
    }
  };
  
  return (
    <section className={`py-16 px-4 ${className || ''}`}>
      <div className="container mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={titleVariants}
        >
          <h2 className="text-4xl font-tajawal font-bold text-white text-center mb-12 relative overflow-hidden inline-block mx-auto w-auto">
            <span className="relative z-10">{title}</span>
            <motion.span 
              className="absolute inset-x-0 bottom-2 h-1 bg-gradient-to-r from-purple-500 to-pink-500" 
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {packages.map((pkg, index) => (
              <motion.div key={index} className="h-full" variants={item}>
                <PackageCard
                  package={pkg}
                  buttonText={buttonText}
                  onClick={() => onPackageClick?.(pkg.title)}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
