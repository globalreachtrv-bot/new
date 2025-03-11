
import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
}

export const SectionTitle = ({ title }: SectionTitleProps) => {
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
  );
};
