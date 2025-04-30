
import { PackageItem } from "@/data/packages2/types";
import { CalendarDays, Hotel, Users, Car, MapPin, Check, DollarSign, Info } from "lucide-react";
import { ReactNode } from "react";

/**
 * تنسيق مسار الصورة بإزالة بادئة 'public/' إذا كانت موجودة
 */
export const formatImagePath = (path: string): string => {
  return path.startsWith('public/') ? path.replace('public/', '/') : path;
};

/**
 * تحديد الأيقونة المناسبة بناءً على محتوى الوصف
 */
export const getIconForDescription = (desc: string, destinations?: string[]): ReactNode => {
  const lowerDesc = desc.toLowerCase();
  
  if (lowerDesc.includes("أيام") || lowerDesc.includes("ليالي") || lowerDesc.includes("يوم")) {
    return CalendarDays({ className: "h-4 w-4 text-[#33C3F0] flex-shrink-0" });
  } else if (lowerDesc.includes("فندق") || lowerDesc.includes("حياة") || lowerDesc.includes("ريجنس") || lowerDesc.includes("مخيم")) {
    return Hotel({ className: "h-4 w-4 text-[#33C3F0] flex-shrink-0" });
  } else if (lowerDesc.includes("إفطار") || lowerDesc.includes("شخص") || lowerDesc.includes("وجبات")) {
    return Users({ className: "h-4 w-4 text-[#33C3F0] flex-shrink-0" });
  } else if (lowerDesc.includes("سيارة") || lowerDesc.includes("استقبال") || lowerDesc.includes("توصيل") || lowerDesc.includes("المطار")) {
    return Car({ className: "h-4 w-4 text-[#33C3F0] flex-shrink-0" });
  } else if (lowerDesc.includes("ضريبة")) {
    return DollarSign({ className: "h-4 w-4 text-[#33C3F0] flex-shrink-0" });
  } else if (destinations && destinations.some(dest => lowerDesc.includes(dest.toLowerCase()))) {
    return MapPin({ className: "h-4 w-4 text-[#33C3F0] flex-shrink-0" });
  } else {
    return Check({ className: "h-4 w-4 text-[#33C3F0] flex-shrink-0" });
  }
};
