
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket } from "lucide-react";
import { motion } from "framer-motion";

interface VisaCardProps {
  title: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  onClick: () => void;
  index: number;
}

export const VisaCard = ({ 
  title, 
  description, 
  price, 
  duration, 
  image, 
  onClick, 
  index 
}: VisaCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="cursor-pointer transform transition-transform hover:scale-105"
    >
      <Card className="hover:shadow-lg transition-shadow">
        <div className="h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover rounded-t-lg"
          />
        </div>
        <CardHeader>
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
            <Ticket className="w-6 h-6 text-accent" />
          </div>
          <CardTitle className="font-tajawal">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 font-tajawal mb-2">{description}</p>
          <p className="text-gray-600 font-tajawal mb-4">{duration}</p>
          <p className="text-accent font-tajawal font-bold">{price}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
};
