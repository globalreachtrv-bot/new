import { Calendar, BedDouble, Coffee, Receipt, CheckCircle2 } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

export const HotelFeatures = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div className="space-y-1.5 mb-3">
      <div className="flex items-center gap-2 text-gray-600">
        <Calendar className="w-3 h-3" />
        <span className="text-xs font-tajawal">
          {isEnglish ? "5 Nights" : "5 أيام"}
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <BedDouble className="w-3 h-3" />
        <span className="text-xs font-tajawal">
          {isEnglish ? "Deluxe Room" : "غرفة ديلوكس"}
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <Coffee className="w-3 h-3" />
        <span className="text-xs font-tajawal">
          {isEnglish ? "Breakfast for Two" : "شامل الافطار لشخصين"}
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <Receipt className="w-3 h-3" />
        <span className="text-xs font-tajawal">
          {isEnglish ? "Tax Included" : "شامل الضريبة"}
        </span>
      </div>
    </div>
  );
};
