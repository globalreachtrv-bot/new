
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface PackageCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  index: number;
  buttonText: string;
  className?: string;
  onButtonClick?: () => void;
}

export const PackageCard = ({
  title,
  description,
  price,
  image,
  index,
  buttonText,
  className = "bg-white/10",
  onButtonClick
}: PackageCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`${className} backdrop-blur-md rounded-xl overflow-hidden shadow-xl border border-white/10`}
    >
      <div 
        className="h-48 w-full"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="p-4">
        <h3 className="text-xl font-tajawal font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-300 font-tajawal mb-3 text-sm">{description}</p>
        <div className="flex justify-between items-center">
          <p className="text-xl font-bold text-accent">{price}</p>
          <Button 
            variant="default"
            className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300"
            onClick={onButtonClick}
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
