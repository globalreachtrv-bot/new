
import { motion } from "framer-motion";

interface LogosSectionProps {
  altText: string;
}

export const LogosSection = ({ altText }: LogosSectionProps) => {
  const logos = [
    {
      src: "/lovable-uploads/db85381e-e66e-4d92-b1de-bd43d7d12fdc.png",
      alt: "Ministry of Tourism"
    },
    {
      src: "/lovable-uploads/53250239-dabd-422a-a97e-6f4e1b0e8a50.png",
      alt: "Tourism Authority"
    },
    {
      src: "/lovable-uploads/e853912d-561a-4ee6-a7d9-82fde2f8ab17.png",
      alt: "Ministry of Commerce"
    },
    {
      src: "/lovable-uploads/53b26d22-f6af-4d79-80a9-8cc60768fbec.png",
      alt: "IATA"
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {logos.map((logo, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.05 }}
          className="flex items-center justify-center p-2 bg-white/10 rounded-lg hover:bg-white/15 transition-colors duration-300"
        >
          <img
            src={logo.src}
            alt={logo.alt}
            className="h-10 w-auto object-contain mix-blend-lighten"
          />
        </motion.div>
      ))}
    </div>
  );
};
