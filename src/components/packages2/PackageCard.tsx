
import { PackageItem } from "@/data/packages2/types";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { PackageCardDescription } from "./card/PackageCardDescription";
import { PackageCardImage } from "./card/PackageCardImage";
import { PackageCardFooter } from "./card/PackageCardFooter";
import { Check, Hotel, MapPin, Calendar, Coffee, Plane, Car, Star } from "lucide-react";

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

  // استخراج الفنادق من الوصف بشكل أكثر فعالية
  const hotels = pkg.description
    .filter(item => 
      item.toLowerCase().includes('فندق') || 
      item.toLowerCase().includes('hotel') ||
      item.toLowerCase().includes('resort') ||
      item.toLowerCase().includes('منتجع') ||
      item.includes('marriott') ||
      item.includes('qafqaz')
    )
    .slice(0, 6);

  // استخراج تفاصيل المدة والوجهة
  const duration = pkg.description.find(item => 
    item.includes('أيام') || 
    item.includes('ليالي') || 
    item.includes('يوم') ||
    /\d+\s*(يوم|أيام|ليالي|ليلة)/.test(item)
  );

  // استخراج تفاصيل الوجهات
  const destinations = pkg.description.find(item => 
    item.includes('-') && 
    !item.includes('فندق') &&
    !item.includes('منتجع')
  );

  // استخراج تفاصيل الإفطار
  const breakfast = pkg.description.find(item => 
    item.includes('إفطار') || 
    item.includes('افطار') ||
    item.includes('وجبة')
  );

  // استخراج تفاصيل النقل والاستقبال
  const transport = pkg.description.find(item => 
    item.includes('استقبال') || 
    item.includes('توصيل') || 
    item.includes('توديع')
  );

  // استخراج تفاصيل الطيران
  const flights = pkg.description.find(item => 
    item.includes('طيران') || 
    item.includes('تذاكر')
  );

  // استخراج التفاصيل الأخرى
  const otherDetails = pkg.description.filter(
    item => 
      !hotels.includes(item) && 
      item !== duration && 
      item !== destinations && 
      item !== breakfast && 
      item !== transport &&
      item !== flights
  );

  // تأكد من أن السعر موجود وليس undefined
  const safePrice = pkg.price || "";

  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -5 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
      className={`
        bg-gradient-to-b from-[#1A1F2C]/80 to-[#0f1218]/95 backdrop-blur-md rounded-xl overflow-hidden shadow-xl
        border h-full flex flex-col transition-all
        ${isSelected ? "ring-2 ring-[#33C3F0] border-[#33C3F0]/50" : "border-white/10"}
        ${isHighlighted ? "ring-2 ring-yellow-400 border-yellow-500/50" : ""}
        hover:shadow-2xl hover:shadow-[#33C3F0]/20
      `}
      onClick={() => onClick(pkg)}
    >
      <PackageCardImage package={pkg} isHighlighted={isHighlighted} />
      
      <div className="p-5 backdrop-blur-sm flex-grow flex flex-col gap-3">
        {/* Title with modern design */}
        <h3 className="text-xl font-bold font-tajawal text-right text-white mb-1">
          {pkg.title}
        </h3>
        
        {/* Important details section */}
        <div className="space-y-2">
          {duration && (
            <div className="flex items-center gap-2 justify-end text-white bg-white/5 p-2 rounded-lg">
              <span className="font-medium">{duration}</span>
              <Calendar className="h-4 w-4 text-[#33C3F0]" />
            </div>
          )}
          
          {destinations && (
            <div className="flex items-center gap-2 justify-end text-white bg-white/5 p-2 rounded-lg">
              <span className="font-medium">{destinations}</span>
              <MapPin className="h-4 w-4 text-pink-400" />
            </div>
          )}
        </div>
        
        {/* Hotels section with modern design */}
        {hotels.length > 0 && (
          <div className="bg-white/5 p-3 rounded-lg border border-white/10">
            <h5 className="text-sm font-bold text-[#33C3F0] mb-2 flex items-center gap-2 justify-end">
              <span>{isEnglish ? "Hotels" : "الفنادق"}</span>
              <Hotel className="h-4 w-4" /> 
            </h5>
            <div className="space-y-1.5">
              {hotels.map((hotel, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-white justify-end p-1.5 rounded-lg bg-gradient-to-r from-white/5 to-transparent">
                  <span className="text-white/90 font-medium">{hotel}</span>
                  <Star className="h-3 w-3 text-yellow-400 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Main features with modern design */}
        <div className="bg-white/5 p-3 rounded-lg border border-white/10">
          <h5 className="text-sm font-bold text-[#33C3F0] mb-2 flex items-center gap-2 justify-end">
            <span>{isEnglish ? "Package Features" : "مزايا الباقة"}</span>
          </h5>
          
          <div className="space-y-2 text-sm text-right">
            {breakfast && (
              <div className="flex items-center gap-2 justify-end text-white bg-[#33C3F0]/10 p-1.5 rounded-lg">
                <span className="font-medium">{breakfast}</span>
                <Coffee className="h-4 w-4 text-[#33C3F0]" />
              </div>
            )}
            
            {flights && (
              <div className="flex items-center gap-2 justify-end text-white bg-[#33C3F0]/10 p-1.5 rounded-lg">
                <span className="font-medium">{flights}</span>
                <Plane className="h-4 w-4 text-[#33C3F0]" />
              </div>
            )}
            
            {transport && (
              <div className="flex items-center gap-2 justify-end text-white bg-[#33C3F0]/10 p-1.5 rounded-lg">
                <span className="font-medium">{transport}</span>
                <Car className="h-4 w-4 text-[#33C3F0]" />
              </div>
            )}
            
            {otherDetails.map((detail, idx) => (
              <div key={idx} className="flex items-center gap-2 justify-end text-white bg-[#33C3F0]/10 p-1.5 rounded-lg">
                <span className="font-medium">{detail}</span>
                <Check className="h-4 w-4 text-[#33C3F0]" />
              </div>
            ))}
          </div>
        </div>
        
        {/* Tags section for additional features */}
        {pkg.features && pkg.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 justify-end">
            {pkg.features.map((feature, idx) => (
              <span key={idx} className="text-xs bg-gradient-to-r from-[#33C3F0]/30 to-[#33C3F0]/10 backdrop-blur-sm rounded-full px-2.5 py-1 text-white font-medium border border-white/10">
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
