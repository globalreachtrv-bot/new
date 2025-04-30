
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PackageItem } from "@/data/packages2/types";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { PackageCardImage } from "./card/PackageCardImage";
import { PackageCardDescription } from "./card/PackageCardDescription";
import { PackageCardFooter } from "./card/PackageCardFooter";

interface PackageCardProps {
  package: PackageItem;
  onClick: () => void;
  isSelected?: boolean;
  isHighlighted?: boolean;
}

export const PackageCard = ({ 
  package: pkg, 
  onClick, 
  isSelected = false,
  isHighlighted = false 
}: PackageCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className="h-full"
    >
      <Card className={`h-full flex flex-col overflow-hidden ${
        isHighlighted 
          ? 'bg-yellow-900/20 border-yellow-400/50 shadow-lg shadow-yellow-500/20' 
          : isSelected 
            ? 'bg-white/20 ring-2 ring-[#33C3F0]' 
            : 'bg-white/10'
        } backdrop-blur-sm border-white/20 text-white hover:bg-white/15 transition duration-300`}>
        
        {/* صورة الباقة مع العنوان والوجهات */}
        <PackageCardImage package={pkg} isHighlighted={isHighlighted} />
        
        {/* عنوان قسم التفاصيل */}
        <CardHeader className="p-4 pb-2">
          <div className="flex items-center gap-2">
            <Info className={`h-4 w-4 ${isHighlighted ? 'text-yellow-400' : 'text-[#33C3F0]'}`} />
            <h4 className="text-lg font-semibold font-tajawal">تفاصيل الباقة</h4>
          </div>
        </CardHeader>
        
        {/* وصف ومميزات الباقة */}
        <CardContent className="p-0 flex-grow">
          <PackageCardDescription package={pkg} isHighlighted={isHighlighted} />
        </CardContent>
        
        {/* زر الحجز والسعر */}
        <PackageCardFooter 
          price={pkg.price} 
          isSelected={isSelected} 
          isHighlighted={isHighlighted} 
          onClick={onClick} 
        />
      </Card>
    </motion.div>
  );
};
