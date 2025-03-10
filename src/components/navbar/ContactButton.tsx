
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface ContactButtonProps {
  whatsappNumber: string;
}

export const ContactButton = ({ whatsappNumber }: ContactButtonProps) => {
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <motion.div 
      whileHover={{ scale: 1.05 }} 
      whileTap={{ scale: 0.95 }}
      className="relative"
    >
      <Button
        variant="default"
        className="font-tajawal bg-gradient-to-r from-[#33C3F0] to-blue-500 hover:from-[#33C3F0] hover:to-blue-600 text-white px-6 py-2.5 rounded-full flex items-center gap-2.5 shadow-md hover:shadow-lg transition-all duration-300"
        asChild
      >
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center">
          <Phone className="w-4 h-4" />
          <span className="font-medium">{whatsappNumber.slice(-9)}</span>
        </a>
      </Button>
    </motion.div>
  );
};
