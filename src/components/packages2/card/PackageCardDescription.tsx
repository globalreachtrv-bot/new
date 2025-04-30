
import { PackageItem } from "@/data/packages2/types";
import { Check } from "lucide-react";
import { getIconForDescription } from "./PackageCardUtils";

interface PackageCardDescriptionProps {
  package: PackageItem;
  isHighlighted: boolean;
}

export const PackageCardDescription = ({ package: pkg, isHighlighted }: PackageCardDescriptionProps) => {
  return (
    <div className="p-4 pt-0 flex-grow space-y-3">
      <ul className="space-y-2">
        {pkg.description && pkg.description.map((desc, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-gray-200">
            {getIconForDescription(desc, pkg.destinations)}
            <span>{desc}</span>
          </li>
        ))}
      </ul>
      
      {pkg.highlights && pkg.highlights.length > 0 && (
        <div className="pt-3 mt-3 border-t border-white/10">
          <h5 className="text-sm font-medium mb-2 flex items-center gap-1">
            <Check className={`h-4 w-4 ${isHighlighted ? 'text-yellow-400' : 'text-[#33C3F0]'}`} /> أبرز المعالم
          </h5>
          <div className="flex flex-wrap gap-2">
            {pkg.highlights.map((highlight, i) => (
              <span key={i} className={`text-xs ${isHighlighted ? 'bg-yellow-600/30' : 'bg-[#33C3F0]/20'} rounded-full px-2 py-0.5`}>
                {highlight}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
