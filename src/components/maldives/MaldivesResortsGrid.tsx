
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { MoscowHotelsGrid } from "@/components/moscow/MoscowHotelsGrid";
import { getMaldivesResortsContent, ResortType } from "@/data/maldives/resortData";

interface MaldivesResortsGridProps {
  onResortSelect: (resort: { title: string; price: string }) => void;
}

export const MaldivesResortsGrid = ({ onResortSelect }: MaldivesResortsGridProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const content = getMaldivesResortsContent(isEnglish);
  
  return (
    <div className="max-w-7xl mx-auto mb-16">
      <MoscowHotelsGrid 
        hotels={content.resorts}
        onHotelSelect={onResortSelect}
        columns={4}
      />
    </div>
  );
};
