
import React from 'react';
import { Check, Coffee, Plane, Hotel, MapPin, DollarSign, CalendarDays, Flag } from 'lucide-react';

interface PackageCardDescriptionProps {
  description: string[];
  limit?: number;
  showIcons?: boolean;
  className?: string;
}

export const PackageCardDescription: React.FC<PackageCardDescriptionProps> = ({
  description,
  limit = 10,
  showIcons = true,
  className = ""
}) => {
  // Filter out empty strings and limit the number of items shown
  const descriptionItems = description
    .filter(item => item && item.trim() !== '')
    .slice(0, limit);
  
  if (descriptionItems.length === 0) {
    return null;
  }

  const getIconForDescription = (text: string) => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('فندق') || lowerText.includes('hotel') || lowerText.includes('منتجع') || lowerText.includes('resort')) {
      return Hotel;
    }
    if (lowerText.includes('أيام') || lowerText.includes('ليالي') || lowerText.includes('days') || lowerText.includes('nights')) {
      return CalendarDays;
    }
    if (lowerText.includes('إفطار') || lowerText.includes('فطور') || lowerText.includes('وجبة') || lowerText.includes('breakfast')) {
      return Coffee;
    }
    if (lowerText.includes('استقبال') || lowerText.includes('توديع') || lowerText.includes('مطار') || lowerText.includes('airport')) {
      return Plane;
    }
    if (lowerText.includes('جولات') || lowerText.includes('سياحية') || lowerText.includes('tour')) {
      return Flag;
    }
    if (lowerText.includes('ضريبة') || lowerText.includes('tax')) {
      return DollarSign;
    }
    if (lowerText.includes('بوكيت') || lowerText.includes('باتومي') || lowerText.includes('تبليسي')) {
      return MapPin;
    }
    
    return Check;
  };

  return (
    <ul className={`space-y-1 text-sm ${className} text-right`}>
      {descriptionItems.map((item, index) => {
        const IconComponent = showIcons ? getIconForDescription(item) : Check;
        
        return (
          <li key={index} className="flex items-center gap-2 rounded-md px-1 py-0.5 transition-colors duration-200 hover:bg-white/5 justify-end">
            <span className="flex-1 font-medium text-white/90 text-right">{item}</span>
            {showIcons && <IconComponent className="h-4 w-4 text-[#33C3F0] mt-0.5 flex-shrink-0" />}
          </li>
        );
      })}
    </ul>
  );
};
