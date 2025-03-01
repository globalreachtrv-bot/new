
import { Hotel, DollarSign } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";

export const HotelTimelinePackage2 = () => {
  const {
    isEnglish
  } = useContext(LanguageContext);
  return <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden shadow-lg hover:bg-white/15 transition-all duration-300">
      <div className="bg-green-600/80 text-white font-bold text-center py-3">
        {isEnglish ? "HOTEL ITINERARY" : "برنامج الإقامة"}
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
              {isEnglish ? "VILLA TANTAWAN RESORT AND SPA" : "فيلا تانتاوان ريزورت آند سبا"}
            </div>
            <div className="flex justify-between text-sm mt-1">
              <div className="font-medium text-green-300">
                {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
              </div>
              <div className="text-right">
                <div className="text-gray-300">
                  {isEnglish ? "Nights" : "عدد الليالي"}
                </div>
                <div className="font-bold text-center text-white">5</div>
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
              {isEnglish ? "CENTARA GRAND BEACH RESORT & VILLAS KRABI" : "سنتارا جراند بيتش ريزورت وفيلات كرابي"}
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
              {isEnglish ? "AVANI+ RIVERSIDE BANGKOK HOTEL" : "أفاني+ ريفرسايد بانكوك هوتيل"}
            </div>
            <div className="flex justify-between text-sm mt-1">
              <div className="font-medium text-green-300">
                {isEnglish ? "Breakfast included for two" : "شامل الافطار لشخصين"}
              </div>
              <div className="text-right">
                <div className="text-gray-300">
                  {isEnglish ? "Nights" : "عدد الليالي"}
                </div>
                <div className="font-bold text-center text-white">2</div>
              </div>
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
              <DollarSign className="w-5 h-5 text-green-400 mr-1" />
              <span className="font-bold text-green-300 text-xl">8,450 ريال</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
