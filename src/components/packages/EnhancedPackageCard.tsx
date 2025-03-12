
import { motion } from "framer-motion";
import { MapPin, Star, Plane, Coffee, Car, Calendar, Users, Check } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  duration?: string;
  features?: string[];
  onClick?: () => void;
  buttonText: string;
}

export const EnhancedPackageCard = ({ 
  title, 
  description, 
  price, 
  image,
  duration,
  features = [],
  onClick,
  buttonText
}: PackageCardProps) => {
  const descriptionLines = description.split('\n').filter(line => line.trim());

  const getIconForLine = (line: string) => {
    if (line.includes("أيام") || line.includes("days")) return <Calendar className="h-4 w-4 text-[#33C3F0]" />;
    if (line.includes("فندق") || line.includes("hotel")) return <Star className="h-4 w-4 text-yellow-400" />;
    if (line.includes("افطار") || line.includes("breakfast")) return <Coffee className="h-4 w-4 text-[#33C3F0]" />;
    if (line.includes("استقبال") || line.includes("transfer")) return <Car className="h-4 w-4 text-[#33C3F0]" />;
    if (line.includes("طيران") || line.includes("flight")) return <Plane className="h-4 w-4 text-[#33C3F0]" />;
    return <Check className="h-4 w-4 text-[#33C3F0]" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.2 }
      }}
      className="h-full"
    >
      <Card className="overflow-hidden border-0 shadow-lg h-full flex flex-col bg-white">
        <div className="relative h-48">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {duration && (
            <div className="absolute top-4 left-4 bg-[#33C3F0]/90 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{duration}</span>
            </div>
          )}
        </div>

        <CardHeader className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-tajawal font-bold text-gray-800">{title}</h3>
            <div className="text-[#33C3F0] font-bold font-tajawal">{price}</div>
          </div>
        </CardHeader>

        <CardContent className="p-4 pt-0 flex-grow">
          <div className="space-y-3">
            {descriptionLines.map((line, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0">
                  {getIconForLine(line)}
                </span>
                <p className="text-gray-600 font-tajawal text-sm">{line}</p>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
              "mt-6 w-full py-2.5 px-4 rounded-lg",
              "bg-gradient-to-r from-[#33C3F0] to-[#2B4C7E]",
              "text-white font-tajawal font-medium",
              "transition-all duration-200",
              "hover:shadow-lg"
            )}
          >
            {buttonText}
          </motion.button>
        </CardContent>
      </Card>
    </motion.div>
  );
};
