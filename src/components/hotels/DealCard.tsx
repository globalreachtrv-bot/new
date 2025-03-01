
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PackageDescription } from "./PackageDescription";
import { getPackageType } from "./utils/getPackageType";
import { useState } from "react";
import { DollarSign } from "lucide-react";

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
  const [imageError, setImageError] = useState(false);
  
  // تحويل الوصف إلى مصفوفة من الأسطر
  const descriptionLines = description.split('\n');
  
  // تحديد نوع الباقة
  const packageType = getPackageType(title);

  // Format the price text
  const formattedPrice = price.includes("Starting from") || price.includes("ابتداء من") 
    ? price.replace("ريال", "").trim()
    : `ابتداء من ${price.replace("ريال", "").trim()}`;

  const handleImageError = () => {
    console.error("Failed to load image:", image);
    setImageError(true);
  };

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
            src={imageError ? "/placeholder.svg" : image} 
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={handleImageError}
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
          <div className="flex items-center bg-accent/5 p-2 rounded-lg">
            <p className="text-accent font-tajawal font-bold text-base">
              {formattedPrice}
            </p>
            <DollarSign className="h-5 w-5 text-green-500 ml-1" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
