
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";

interface RussiaHeroSectionProps {
  title: string;
  description: string;
  features: string[];
}

export const RussiaHeroSection = ({ title, description, features }: RussiaHeroSectionProps) => {
  return (
    <>
      <HeroSection title={title} description={description} />
      <FeaturesGrid features={features} />
    </>
  );
};
