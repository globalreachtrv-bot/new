
import { PackageDescriptionItem } from "./PackageDescriptionItem";
import { getDescriptionIcon } from "./getDescriptionIcon";

interface PackageDescriptionListProps {
  description: string;
  isRightToLeft: boolean;
}

export const PackageDescriptionList = ({ description, isRightToLeft }: PackageDescriptionListProps) => {
  if (!description) return null;
  
  const descLines = description.split('\n').filter(line => line.trim() !== '');
  
  return (
    <div className="mb-4 flex-grow">
      {descLines.map((line, index) => {
        const icon = getDescriptionIcon(line);
        const isHighlighted = index === 0 || line.toLowerCase().includes("days") || 
                              line.toLowerCase().includes("ايام") || line.toLowerCase().includes("nights") || 
                              line.toLowerCase().includes("لياليٍ");
        
        return (
          <PackageDescriptionItem
            key={index}
            icon={icon}
            text={line}
            index={index}
            isRightToLeft={isRightToLeft}
            highlight={isHighlighted}
          />
        );
      })}
    </div>
  );
};
