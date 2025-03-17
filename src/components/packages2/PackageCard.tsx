
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PackageItem } from '@/data/packages2/types';
import { useContext } from 'react';
import { LanguageContext } from '@/App';
import { motion } from 'framer-motion';

interface PackageCardProps {
  packageItem: PackageItem;
  onClick: () => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ packageItem, onClick }) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <motion.div
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden bg-white/5 border-white/20 backdrop-blur-md">
        <div className="h-48 overflow-hidden">
          <img 
            src={packageItem.image} 
            alt={packageItem.title} 
            className="w-full h-full object-cover"
          />
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="font-tajawal text-lg text-white">{packageItem.title}</CardTitle>
          <div className="text-[#33C3F0] text-sm font-medium">
            {packageItem.duration}
          </div>
        </CardHeader>
        <CardContent className="flex-grow pb-2">
          <ul className="text-sm space-y-1">
            {packageItem.description.map((feature, idx) => (
              <li key={idx} className="text-gray-300 flex items-center gap-2">
                <span className="text-[#33C3F0]">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="flex justify-between items-center mt-auto">
          <div className="text-white font-bold">{packageItem.price}</div>
          <Button 
            size="sm"
            className="bg-[#33C3F0] hover:bg-[#33C3F0]/80 text-white"
            onClick={onClick}
          >
            {isEnglish ? "Book Now" : "احجز الآن"}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
