
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { PageBackground } from "@/components/spain-tour/PageBackground";
import { BookingSection } from "@/components/spain-tour/BookingSection";
import { HotelsGrid } from "@/components/spain-tour/HotelsGrid";
import { getSpainContent } from "@/components/spain-tour/SpainContent";
import { FeaturesSection } from "@/components/spain-tour/FeaturesSection";

const SpainTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const text = getSpainContent(isEnglish);

  return (
    <>
      <Navbar />
      <PageBackground>
        <HeroSection title={text.title} description={text.description} />
        
        <FeaturesSection 
          subtitle={text.subtitle}
          features={text.features} 
        />

        <div className="max-w-7xl mx-auto mt-12">
          <HotelsGrid hotels={text.fourStarHotels} />
        </div>

        <BookingSection formLabels={text.formLabels} isEnglish={isEnglish} />
      </PageBackground>
    </>
  );
};

export default SpainTour;
