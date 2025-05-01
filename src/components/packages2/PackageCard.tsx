
import { PackageItem } from "@/data/packages2/types";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { motion } from "framer-motion";
import { PackageCardDescription } from "./card/PackageCardDescription";
import { PackageCardImage } from "./card/PackageCardImage";
import { PackageCardFooter } from "./card/PackageCardFooter";
import { Check, Hotel, MapPin, Calendar, Coffee, Plane, Car } from "lucide-react";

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
        {/* Title */}
        <h3 className="text-lg font-bold text-white mb-2 font-tajawal text-right">
          {pkg.title}
        </h3>
        
        {/* Important details - مدة الرحلة والوجهات */}
        <div className="mb-3 space-y-2">
          {duration && (
            <div className="flex items-center gap-2 justify-end text-white">
              <span className="font-medium">{duration}</span>
              <Calendar className="h-4 w-4 text-yellow-400" />
            </div>
          )}
          
          {destinations && (
            <div className="flex items-center gap-2 justify-end text-white">
              <span className="font-medium">{destinations}</span>
              <MapPin className="h-4 w-4 text-red-400" />
            </div>
          )}
        </div>
        
        {/* قسم الفنادق */}
        {hotels.length > 0 && (
          <div className="mb-3 bg-white/10 p-2 rounded-md">
            <h5 className="text-sm font-medium text-yellow-300 mb-1.5 flex items-center gap-1 justify-end">
              <span>{isEnglish ? "Hotels" : "الفنادق"}</span>
              <Hotel className="h-4 w-4" /> 
            </h5>
            <div className="space-y-1">
              {hotels.map((hotel, idx) => (
                <div key={idx} className="flex items-center gap-1 text-xs text-white justify-end bg-white/5 px-2 py-1 rounded">
                  <span className="text-white/90">{hotel}</span>
                  <span className="text-[#33C3F0] mr-1">•</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* المزايا الرئيسية */}
        <div className="mb-3">
          <h5 className="text-sm font-medium text-yellow-300 mb-1.5 flex items-center gap-1 justify-end">
            <span>{isEnglish ? "Package Features" : "مزايا الباقة"}</span>
          </h5>
          
          <div className="space-y-1 text-sm text-right">
            {breakfast && (
              <div className="flex items-center gap-2 justify-end text-gray-100">
                <span>{breakfast}</span>
                <Coffee className="h-4 w-4 text-[#33C3F0]" />
              </div>
            )}
            
            {flights && (
              <div className="flex items-center gap-2 justify-end text-gray-100">
                <span>{flights}</span>
                <Plane className="h-4 w-4 text-[#33C3F0]" />
              </div>
            )}
            
            {transport && (
              <div className="flex items-center gap-2 justify-end text-gray-100">
                <span>{transport}</span>
                <Car className="h-4 w-4 text-[#33C3F0]" />
              </div>
            )}
            
            {otherDetails.map((detail, idx) => (
              <div key={idx} className="flex items-center gap-2 justify-end text-gray-100">
                <span>{detail}</span>
                <Check className="h-4 w-4 text-[#33C3F0]" />
              </div>
            ))}
          </div>
        </div>
        
        {/* عرض المزايا الإضافية كعلامات */}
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
