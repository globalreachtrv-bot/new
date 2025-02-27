
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PackageDescription } from "./PackageDescription";
import { getPackageType } from "./utils/getPackageType";

interface DealCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  index: number;
  onClick: () => void;
}

export const DealCard = ({ 
  title, 
  description, 
  price, 
  image, 
  index, 
  onClick 
}: DealCardProps) => {
  // تحويل الوصف إلى مصفوفة من الأسطر
  const descriptionLines = description.split('\n');
  
  // تحديد نوع الباقة
  const packageType = getPackageType(title);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
        <div className="h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardHeader className="p-4">
          <CardTitle className="font-tajawal text-xl font-bold text-primary">{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <PackageDescription 
            descriptionLines={descriptionLines} 
            type={packageType} 
          />
          <p className="text-accent font-tajawal font-bold text-lg bg-accent/5 p-2 rounded-lg inline-block">
            {price}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};
