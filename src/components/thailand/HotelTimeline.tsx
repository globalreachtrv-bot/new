
import { Hotel } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";
export const HotelTimeline = () => {
  const {
    isEnglish
  } = useContext(LanguageContext);
  return <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden shadow-lg hover:bg-white/15 transition-all duration-300">
      <div className="bg-green-600/80 text-white font-bold text-center py-3">
        {isEnglish ? "PACKAGE 1: BANGKOK - PHUKET" : "باكج 1: بانكوك - بوكيت"}
      </div>
      <div className="p-4 space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-12 h-12 bg-orange-500/80 rounded-full flex items-center justify-center">
              <Hotel className="w-6 h-6 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              1
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 flex-1">
            <div className="font-semibold text-white">
              {isEnglish ? "AVANI SUKHUMVIT BANGKOK" : "أفاني سوكومفيت بانكوك"}
            </div>
            <div className="flex justify-between text-sm mt-1">
              <div className="font-medium text-green-300">
                {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
              </div>
              <div className="text-right">
                <div className="text-gray-300">
                  {isEnglish ? "Nights" : "عدد الليالي"}
                </div>
                <div className="font-bold text-center text-white">1</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-12 h-12 bg-cyan-500/80 rounded-full flex items-center justify-center">
              <Hotel className="w-6 h-6 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-6 h-6 bg-cyan-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              2
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 flex-1">
            <div className="font-semibold text-white">
              {isEnglish ? "DEWA PHUKET RESORT" : "منتجع ديوا بوكيت"}
            </div>
            <div className="flex justify-between text-sm mt-1">
              <div className="font-medium text-green-300">
                {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
              </div>
              <div className="text-right">
                <div className="text-gray-300">
                  {isEnglish ? "Nights" : "عدد الليالي"}
                </div>
                <div className="font-bold text-center text-white">6</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-12 h-12 bg-orange-500/80 rounded-full flex items-center justify-center">
              <Hotel className="w-6 h-6 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              3
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 flex-1">
            <div className="font-semibold text-white">
              {isEnglish ? "DOUBLETREE BY HILTON" : "دبل تري باي هيلتون"}
            </div>
            <div className="flex justify-between text-sm mt-1">
              <div className="font-medium text-green-300">
                {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
              </div>
              <div className="text-right">
                <div className="text-gray-300">
                  {isEnglish ? "Nights" : "عدد الليالي"}
                </div>
                <div className="font-bold text-center text-white">3</div>
              </div>
            </div>
          </div>
        </div>

        {/* Package features */}
        <div className="grid grid-cols-2 gap-2 mx-2 mt-3">
          <div className="bg-white/15 backdrop-blur-sm rounded-lg p-2 text-center">
            <div className="text-white text-sm">
              {isEnglish ? "Airport Transfers" : "استقبال وتوديع"}
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-lg p-2 text-center">
            <div className="text-white text-sm">
              {isEnglish ? "5-Star Hotels" : "فندق 5 نجوم"}
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-lg p-2 text-center">
            <div className="text-white text-sm">
              {isEnglish ? "Internal Flights" : "طيران داخلي"}
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-lg p-2 text-center">
            <div className="text-white text-sm">
              {isEnglish ? "Breakfast for Two" : "الافطار لشخصين"}
            </div>
          </div>
        </div>

        {/* Package price */}
        <div className="bg-white/15 backdrop-blur-sm p-4 mx-[56px] my-[15px] py-[13px] px-0 rounded-full">
          <div className="flex items-center justify-center gap-2 my-[13px]">
            <div className="text-white font-medium">
              {isEnglish ? "Package Price" : "سعر الباكج"}
            </div>
            <div className="flex items-center">
              <span className="font-bold text-green-300 text-xl">7,216 ريال</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
