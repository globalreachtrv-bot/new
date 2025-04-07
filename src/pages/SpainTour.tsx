
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { PageBackground } from "@/components/spain-tour/PageBackground";
import { BookingSection } from "@/components/spain-tour/BookingSection";
import { HotelsGrid } from "@/components/spain-tour/HotelsGrid";
import { getSpainContent } from "@/components/spain-tour/SpainContent";

const SpainTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const text = getSpainContent(isEnglish);

  return (
    <>
      <Navbar />
      <PageBackground>
        <HeroSection title={text.title} description={text.description} />
        
        <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
          {text.subtitle}
        </h2>
        
        <FeaturesGrid features={text.features} />

        <div className="max-w-7xl mx-auto mt-12">
          <HotelsGrid hotels={text.fourStarHotels} />
        </div>

        <BookingSection formLabels={text.formLabels} isEnglish={isEnglish} />
      </PageBackground>
    </>
  );
};

export default SpainTour;
