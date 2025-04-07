
import { Navbar } from "@/components/Navbar";
import { useState } from "react";
import { MaldivesHeader } from "@/components/maldives/MaldivesHeader";
import { MaldivesResortsGrid } from "@/components/maldives/MaldivesResortsGrid";
import { MaldivesBookingSection } from "@/components/maldives/MaldivesBookingSection";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { getMaldivesResortsContent } from "@/data/maldives/resortData";

const MaldivesOffer = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedResort, setSelectedResort] = useState<{ title: string; price: string } | null>(null);
  
  const content = getMaldivesResortsContent(isEnglish);

  const handleResortSelect = (resort: { title: string; price: string }) => {
    setSelectedResort(resort);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 mt-8">
        <MaldivesHeader 
          title={content.title} 
          subtitle={content.subtitle} 
        />

        <MaldivesResortsGrid onResortSelect={handleResortSelect} />

        <MaldivesBookingSection selectedResort={selectedResort} />
      </main>
    </div>
  );
};

export default MaldivesOffer;
