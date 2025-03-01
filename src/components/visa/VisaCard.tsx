
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket, DollarSign } from "lucide-react";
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
  // Replace ريال with empty string
  const formattedPrice = price.replace(/ريال/g, "").trim();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="cursor-pointer transform transition-transform hover:scale-105"
    >
      <Card className="hover:shadow-lg transition-shadow aspect-[4/5] max-w-[300px] mx-auto flex flex-col">
        <div className="h-[40%] overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover rounded-t-lg"
          />
        </div>
        <CardHeader className="p-4 flex-shrink-0">
          <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mb-3">
            <Ticket className="w-5 h-5 text-accent" />
          </div>
          <CardTitle className="font-tajawal text-lg line-clamp-1">{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow flex flex-col justify-between">
          <div>
            <p className="text-gray-600 font-tajawal text-sm mb-2 line-clamp-2">{description}</p>
            <p className="text-gray-600 font-tajawal text-sm mb-3">{duration}</p>
          </div>
          <div className="flex items-center">
            <p className="text-accent font-tajawal font-bold text-sm">{formattedPrice}</p>
            <DollarSign className="h-4 w-4 text-green-500 ml-1" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
