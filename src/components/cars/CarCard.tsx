
import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Calendar, Users, MapPin, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CarDeal {
  title: string;
  description: string;
  price: string;
  features: string;
  image: string;
}

interface CarCardProps {
  deal: CarDeal;
  index: number;
}

export const CarCard: React.FC<CarCardProps> = ({ deal, index }) => {
  const featuresList = deal.features.split(',').map(feature => feature.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ 
        translateY: -8,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
    >
      <Card className="overflow-hidden border-0 shadow-lg transition-all duration-300 h-full">
        <div className="relative">
          <div 
            className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"
          />
          <img 
            src={deal.image} 
            alt={deal.title}
            className="w-full h-52 object-cover"
          />
          <div className="absolute top-4 left-4">
            <div className="bg-accent text-white text-xs font-bold py-1 px-2 rounded-md">
              {index === 0 ? "POPULAR" : index === 1 ? "FAMILY" : index === 2 ? "LUXURY" : "FEATURED"}
            </div>
          </div>
        </div>
        <CardHeader className="pb-2">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
            <Car className="w-6 h-6 text-accent" />
          </div>
          <CardTitle className="font-tajawal text-xl">{deal.title}</CardTitle>
          <p className="text-gray-600 font-tajawal text-sm">{deal.description}</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              {featuresList.map((feature, i) => (
                <div key={i} className="flex items-center text-sm">
                  <Check className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                  <span className="text-gray-700 font-tajawal">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <p className="text-accent font-tajawal font-bold text-lg">{deal.price}</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium text-white",
                  "bg-accent hover:bg-accent/90 transition-colors duration-200"
                )}
              >
                Book Now
              </motion.button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
