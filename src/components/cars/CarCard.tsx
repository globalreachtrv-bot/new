
import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car } from "lucide-react";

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="hover:shadow-lg transition-shadow">
        <div className="bg-transparent">
          <img 
            src={deal.image} 
            alt={deal.title}
            className="w-full h-48 object-contain rounded-t-lg"
          />
        </div>
        <CardHeader>
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
            <Car className="w-6 h-6 text-accent" />
          </div>
          <CardTitle className="font-tajawal">{deal.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 font-tajawal mb-2">{deal.description}</p>
          <p className="text-gray-600 font-tajawal mb-4">{deal.features}</p>
          <p className="text-accent font-tajawal font-bold">{deal.price}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
};
