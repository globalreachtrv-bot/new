
import { motion } from "framer-motion";

export interface MoscowHeaderProps {
  title: string;
  description: string;
}

export const MoscowHeader = ({ title, description }: MoscowHeaderProps) => {
  return (
    <div className="w-full h-[300px] relative overflow-hidden">
      <img 
        src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
        alt="Moscow Hotels Banner"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
            {title}
          </h1>
          <p className="text-xl text-white/90 font-tajawal">
            {description}
          </p>
        </motion.div>
      </div>
    </div>
  );
};
