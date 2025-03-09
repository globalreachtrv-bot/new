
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
    >
      <Button
        variant="default"
        className="font-tajawal bg-gradient-to-r from-[#33C3F0] to-blue-500 hover:from-[#33C3F0] hover:to-blue-600 text-white px-6 rounded-full flex items-center gap-2 shadow-lg"
        asChild
      >
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <Phone className="w-4 h-4" />
          {whatsappNumber.slice(-9)}
        </a>
      </Button>
    </motion.div>
  );
};
