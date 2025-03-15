
import { useContext, useState } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { HeroBanner } from "@/components/singapore/page/HeroBanner";
import { WhyChooseSingapore } from "@/components/singapore/page/WhyChooseSingapore";
import { PackageSection } from "@/components/singapore/page/PackageSection";
import { BookingSection } from "@/components/singapore/page/BookingSection";
import { CallToAction } from "@/components/singapore/page/CallToAction";

interface Package {
  title: string;
  description: string;
  price: string;
  image: string;
}

const SingaporePackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const scrollToBookingForm = () => {
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookNowClick = (pkg: Package) => {
    setSelectedPackage(pkg);
    scrollToBookingForm();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f9fa] to-[#e9ecef]">
      <Navbar />
      
      <HeroBanner />

      <div className="container mx-auto px-4 py-12">
        <WhyChooseSingapore />
        <PackageSection onBookNowClick={handleBookNowClick} />
        <BookingSection selectedPackage={selectedPackage} />
      </div>

      <CallToAction />
    </div>
  );
};

export default SingaporePackages;
