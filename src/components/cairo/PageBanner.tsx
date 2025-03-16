
import { motion } from "framer-motion";

interface PageBannerProps {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export const PageBanner = ({ title, subtitle, imageUrl }: PageBannerProps) => {
  return (
    <div className="w-full h-[350px] relative overflow-hidden">
      <img 
        src={imageUrl}
        alt={title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center px-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
            {title}
          </h1>
          <p className="text-xl text-white/90 font-tajawal max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </div>
  );
};
