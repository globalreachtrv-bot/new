
import { ReactNode } from "react";
import { Car, Hotel, Coffee, PlaneTakeoff } from "lucide-react";

interface PackageFeaturesProps {
  features: string[];
  children?: ReactNode;
}

export const PackageFeatures = ({ features, children }: PackageFeaturesProps) => {
  return (
    <div className="mb-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            <div className="flex flex-col items-center gap-4 text-center">
              {index === 0 ? <Car className="w-8 h-8 text-green-400" /> : 
               index === 1 ? <PlaneTakeoff className="w-8 h-8 text-green-400" /> :
               index === 2 ? <Hotel className="w-8 h-8 text-green-400" /> : 
               <Coffee className="w-8 h-8 text-green-400" />}
              <p className="text-white font-tajawal">{feature}</p>
            </div>
          </div>
        ))}
      </div>
      {children && (
        <div className="mt-8">
          {children}
        </div>
      )}
    </div>
  );
};
