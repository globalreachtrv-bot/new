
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
  onPackageClick?: (packageTitle: any) => void;
  showSaleLabels?: boolean;
  showCornerLabels?: boolean;
}

export const PackageGrid = ({ 
  title, 
  packages, 
  buttonText, 
  className, 
  onPackageClick,
  showSaleLabels = false,
  showCornerLabels = false
}: PackageGridProps) => {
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
    <section className={`py-20 px-4 relative ${className || ''}`}>
      {/* Background Image for Travel Section */}
      <div className="absolute inset-0 z-0 opacity-10 bg-center bg-cover bg-no-repeat pointer-events-none" 
           style={{ backgroundImage: "url('/lovable-uploads/e0c222fd-bcf4-46d9-b433-c3c8732c8a5d.png')" }}></div>
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={titleVariants}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-tajawal font-bold text-white inline-block mx-auto relative">
            <span className="relative z-10">{title}</span>
            <motion.span 
              className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-[#33C3F0] to-purple-500 rounded-full" 
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </h2>
        </motion.div>
          
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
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
                onClick={() => onPackageClick?.(pkg)}
                showSaleLabel={showSaleLabels && index % 3 === 0}
                showCornerLabel={showCornerLabels && index % 4 === 0}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
