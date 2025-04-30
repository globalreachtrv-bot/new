
import { PackageItem } from "@/data/packages2/types";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { PackageCardDescription } from "./card/PackageCardDescription";
import { PackageCardImage } from "./card/PackageCardImage";
import { PackageCardFooter } from "./card/PackageCardFooter";
import { Check, Hotel, MapPin } from "lucide-react";

interface PackageCardProps {
  package: PackageItem;
  onClick: (pkg: PackageItem) => void;
  isSelected?: boolean;
  isHighlighted?: boolean;
}

export const PackageCard = ({
  package: pkg,
  onClick,
  isSelected = false,
  isHighlighted = false
}: PackageCardProps) => {
  const { isEnglish } = useContext(LanguageContext);

  // Extract hotels from description more effectively
  const hotels = pkg.description
    .filter(item => 
      item.toLowerCase().includes('فندق') || 
      item.toLowerCase().includes('hotel') ||
      item.toLowerCase().includes('resort') ||
      item.toLowerCase().includes('منتجع') ||
      (item.toLowerCase().includes('marriott')) ||
      (item.toLowerCase().includes('qafqaz'))
    )
    .slice(0, 5);

  // Extract non-hotel details
  const otherDetails = pkg.description.filter(
    item => !hotels.includes(item)
  );

  // تأكد من أن السعر موجود وليس undefined
  const safePrice = pkg.price || "";

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2 }}
      className={`
        bg-gradient-to-b from-white/10 to-black/30 backdrop-blur-md rounded-lg overflow-hidden shadow-lg cursor-pointer
        border h-full flex flex-col transition-all
        ${isSelected ? "ring-2 ring-[#33C3F0]/80 border-[#33C3F0]/50" : "border-white/20"}
        ${isHighlighted ? "ring-2 ring-yellow-400 border-yellow-500/50" : ""}
        hover:shadow-xl hover:shadow-[#33C3F0]/10
      `}
      onClick={() => onClick(pkg)}
    >
      <PackageCardImage package={pkg} isHighlighted={isHighlighted} />
      
      <div className="p-4 backdrop-blur-sm bg-gradient-to-b from-black/40 to-black/60 flex-grow flex flex-col">
        <div className="mb-2 pb-2 border-b border-white/10">
          <h4 className="text-white/90 font-semibold text-sm mb-1 flex items-center gap-1 font-tajawal justify-end">
            <span className="text-yellow-400">تفاصيل الباقة</span>
          </h4>
          
          {/* Hotels section - Enhanced with better styling */}
          {hotels.length > 0 && (
            <div className="mb-3 bg-white/10 p-2 rounded-md">
              <h5 className="text-sm font-medium text-yellow-300 mb-1.5 flex items-center gap-1 justify-end">
                <span>{isEnglish ? "Accommodations" : "الإقامة"}</span>
                <Hotel className="h-4 w-4" /> 
              </h5>
              {hotels.map((hotel, idx) => (
                <div key={idx} className="flex items-center gap-1 text-xs text-white mb-1 last:mb-0 bg-white/5 px-2 py-1 rounded justify-end">
                  <span className="text-white/90">{hotel}</span>
                  <span className="text-[#33C3F0] mr-1">•</span>
                </div>
              ))}
            </div>
          )}
          
          {/* Main package details */}
          <PackageCardDescription 
            description={otherDetails} 
            limit={6} 
            showIcons={true}
            className="text-gray-100 mt-2"
          />
        </div>
        
        {/* Additional features as tags */}
        {pkg.features && pkg.features.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5 justify-end">
            {pkg.features.map((feature, idx) => (
              <span key={idx} className="text-xs bg-white/20 backdrop-blur-sm rounded-full px-2 py-0.5 text-white font-medium">
                {feature}
              </span>
            ))}
          </div>
        )}
        
        <PackageCardFooter 
          price={safePrice} 
          isSelected={isSelected} 
          isHighlighted={isHighlighted} 
          onClick={() => onClick(pkg)} 
        />
      </div>
    </motion.div>
  );
};
