
import React from 'react';
import { getIconForDescription } from './PackageCardUtils';

interface PackageCardDescriptionProps {
  description: string[];
  limit?: number;
  showIcons?: boolean;
  className?: string;
}

export const PackageCardDescription: React.FC<PackageCardDescriptionProps> = ({
  description,
  limit = 5,
  showIcons = true,
  className = ""
}) => {
  // Filter out empty strings and limit the number of items shown
  const descriptionItems = description
    .filter(item => item && item.trim() !== '')
    .slice(0, limit);
  
  if (descriptionItems.length === 0) {
    return null;
  }

  return (
    <ul className={`space-y-1.5 text-sm ${className}`}>
      {descriptionItems.map((item, index) => {
        // Get the appropriate icon component based on the description text
        const IconComponent = showIcons ? getIconForDescription(item) : null;
        
        return (
          <li key={index} className="flex items-start gap-2 backdrop-blur-sm rounded-md px-1 py-0.5 transition-colors duration-200 hover:bg-white/10">
            {showIcons && IconComponent && <IconComponent className="h-4 w-4 text-[#33C3F0] mt-0.5 flex-shrink-0" />}
            <span className="flex-1 font-medium text-white/90">{item}</span>
          </li>
        );
      })}
    </ul>
  );
};
