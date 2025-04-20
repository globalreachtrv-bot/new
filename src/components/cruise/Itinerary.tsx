
import { ChevronDown } from "lucide-react";

interface ItineraryStop {
  day: string;
  location: string;
}

interface ItineraryProps {
  title: string;
  stops: ItineraryStop[];
  isEnglish: boolean;
}

export const Itinerary = ({ title, stops, isEnglish }: ItineraryProps) => {
  return (
    <div className="max-w-4xl mx-auto mb-16">
      <div className="bg-white/95 rounded-xl p-8 shadow-xl">
        <h2 className="text-3xl font-tajawal font-bold text-primary mb-8 text-center">
          {title}
        </h2>
        
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent"></div>
          
          <div className="space-y-8">
            {stops.map((stop, index) => (
              <div key={index} className="relative">
                <div className="absolute left-4 md:left-1/2 -translate-x-2 w-4 h-4 bg-accent rounded-full"></div>
                
                <div className={`flex flex-col md:flex-row ${isEnglish ? 'md:items-center' : 'md:items-center md:flex-row-reverse'} gap-8 ml-12 md:ml-0`}>
                  <div className={`md:w-1/2 ${isEnglish ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                    <h3 className="text-xl font-tajawal font-bold text-primary">
                      {stop.day}
                    </h3>
                  </div>
                  <div className={`md:w-1/2 ${isEnglish ? 'md:text-left md:pl-8' : 'md:text-right md:pr-8'}`}>
                    <p className="text-gray-700 font-tajawal">
                      {stop.location}
                    </p>
                  </div>
                </div>

                <button className="mt-2 flex items-center text-accent hover:text-accent/80 transition-colors ml-12 md:ml-0 md:justify-center">
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
