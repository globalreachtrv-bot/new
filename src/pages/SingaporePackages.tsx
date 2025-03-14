
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroBanner } from "@/components/singapore/page/HeroBanner";
import { WhyChooseSingapore } from "@/components/singapore/page/WhyChooseSingapore";
import { PackageSection } from "@/components/singapore/page/PackageSection";
import { BookingSection } from "@/components/singapore/page/BookingSection";
import { CallToAction } from "@/components/singapore/page/CallToAction";

const SingaporePackages = () => {
  const { isEnglish } = useContext(LanguageContext);

  const scrollToBookingForm = () => {
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f9fa] to-[#e9ecef]">
      <Navbar />
      
      <HeroBanner />

      <div className="container mx-auto px-4 py-12">
        <WhyChooseSingapore />
        <PackageSection onBookNowClick={scrollToBookingForm} />
        <BookingSection />
      </div>

      <CallToAction />
    </div>
  );
};

export default SingaporePackages;
