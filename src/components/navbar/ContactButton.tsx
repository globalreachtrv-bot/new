
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface ContactButtonProps {
  whatsappNumber: string;
}

export const ContactButton = ({ whatsappNumber }: ContactButtonProps) => {
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <motion.div whileHover={{ scale: 1.05 }}>
      <Button
        variant="default"
        className="font-tajawal bg-[#33C3F0] hover:bg-[#33C3F0]/90 text-white px-6 rounded-full flex items-center gap-2"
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
