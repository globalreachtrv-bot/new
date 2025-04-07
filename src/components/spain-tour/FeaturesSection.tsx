
import { Car, Hotel, Coffee, MapPin } from "lucide-react";

interface FeaturesSectionProps {
  features: string[];
  subtitle: string;
}

export const FeaturesSection = ({ features, subtitle }: FeaturesSectionProps) => {
  return (
    <>
      <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
        {subtitle}
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            <div className="flex flex-col items-center gap-4 text-center">
              {index === 0 ? <Car className="w-8 h-8 text-amber-400" /> :
               index === 1 ? <Hotel className="w-8 h-8 text-amber-400" /> :
               index === 2 ? <Coffee className="w-8 h-8 text-amber-400" /> :
               <MapPin className="w-8 h-8 text-amber-400" />}
              <p className="text-lg text-white font-medium font-tajawal">{feature}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
