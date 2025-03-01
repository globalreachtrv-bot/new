
import { Hotel, Coffee, Tag } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";

export const HotelTimeline = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md">
      <div className="bg-orange-500 text-white font-bold text-center py-2">
        {isEnglish ? "HOTEL" : "الفندق"}
      </div>
      <div className="p-2 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
              <Hotel className="w-5 h-5 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              1
            </div>
          </div>
          <div className="bg-gray-100 rounded p-2 flex-1">
            <div className="font-semibold">
              {isEnglish ? "AVANI SUKHUMVIT BANGKOK" : "أفاني سوخومفيت بانكوك"}
            </div>
            <div className="flex justify-between text-xs">
              <div className="font-medium text-gray-700" style={{ fontSize: 'inherit' }}>
                {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
              </div>
              <div>
                <div className="text-gray-500">
                  {isEnglish ? "Nights" : "عدد الليالي"}
                </div>
                <div className="font-bold text-center">1</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
              <Hotel className="w-5 h-5 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-5 h-5 bg-cyan-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              2
            </div>
          </div>
          <div className="bg-gray-100 rounded p-2 flex-1">
            <div className="font-semibold">
              {isEnglish ? "DEWA PHUKET RESORT" : "منتجع ديوا بوكيت"}
            </div>
            <div className="flex justify-between text-xs">
              <div className="font-medium text-gray-700" style={{ fontSize: 'inherit' }}>
                {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
              </div>
              <div>
                <div className="text-gray-500">
                  {isEnglish ? "Nights" : "عدد الليالي"}
                </div>
                <div className="font-bold text-center">6</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
              <Hotel className="w-5 h-5 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              3
            </div>
          </div>
          <div className="bg-gray-100 rounded p-2 flex-1">
            <div className="font-semibold">
              {isEnglish ? "DOUBLETREE BY HILTON" : "دبل تري باي هيلتون"}
            </div>
            <div className="flex justify-between text-xs">
              <div className="font-medium text-gray-700" style={{ fontSize: 'inherit' }}>
                {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
              </div>
              <div>
                <div className="text-gray-500">
                  {isEnglish ? "Nights" : "عدد الليالي"}
                </div>
                <div className="font-bold text-center">3</div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily breakfast buffet and package price */}
        <div className="flex items-center gap-3 mt-4 bg-gray-100 rounded p-3">
          <div className="flex items-center gap-2">
            <Coffee className="w-5 h-5 text-orange-500" />
            <span className="font-medium text-gray-700">
              {isEnglish ? "Daily breakfast buffet" : "بوفيه إفطار يومي"}
            </span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <Tag className="w-5 h-5 text-green-500" />
            <span className="font-bold text-green-600">7,216 ريال</span>
          </div>
        </div>
      </div>
    </div>
  );
};
