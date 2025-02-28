
import { Hotel } from "lucide-react";

export const HotelTimeline = () => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md">
      <div className="bg-orange-500 text-white font-bold text-center py-2">
        HOTEL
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
            <div className="font-semibold">AVANI SUKHUMVIT BANGKOK</div>
            <div className="flex justify-between text-xs">
              <div>
                <div className="text-gray-500">Check In</div>
                <div>01/04/2025</div>
              </div>
              <div>
                <div className="text-gray-500">Check Out</div>
                <div>02/04/2025</div>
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
            <div className="font-semibold">DEWA PHUKET RESORT</div>
            <div className="flex justify-between text-xs">
              <div>
                <div className="text-gray-500">Check In</div>
                <div>02/04/2025</div>
              </div>
              <div>
                <div className="text-gray-500">Check Out</div>
                <div>08/04/2025</div>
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
            <div className="font-semibold">DOUBLETREE BY HILTON</div>
            <div className="flex justify-between text-xs">
              <div>
                <div className="text-gray-500">Check In</div>
                <div>08/04/2025</div>
              </div>
              <div>
                <div className="text-gray-500">Check Out</div>
                <div>11/04/2025</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
