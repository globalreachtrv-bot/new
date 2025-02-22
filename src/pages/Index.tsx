
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TimelineSection } from "@/components/home/TimelineSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FooterSection } from "@/components/home/FooterSection";
import { useNavigate } from "react-router-dom";
import { PackageGrid } from "@/components/home/PackageGrid";
import { useHomeContent } from "@/data/homeContent";
import { DealCard } from "@/components/admin/content/types";
import { getHotDealsContent } from "@/data/content/dealsContent";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { content, islandPackages } = useHomeContent();
  const [hotDeals, setHotDeals] = useState<{ title: string, packages: DealCard[] } | null>(null);

  useEffect(() => {
    const loadHotDeals = async () => {
      try {
        const deals = await getHotDealsContent(isEnglish);
        setHotDeals(deals);
      } catch (error) {
        console.error('Error loading hot deals:', error);
        setHotDeals({ title: '', packages: [] });
      }
    };
    loadHotDeals();
  }, [isEnglish]);

  const handlePackageClick = (packageData: any) => {
    if (packageData.link) {
      navigate(packageData.link);
    }
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      
      <div className="relative">
        <Navbar />
        <HeroSection text={content} />
        <ServicesSection text={content} />
        
        {hotDeals && (
          <PackageGrid
            title={hotDeals.title}
            packages={hotDeals.packages}
            buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
            className="bg-white/10"
            onPackageClick={handlePackageClick}
          />
        )}

        <PackageGrid
          title={islandPackages.title}
          packages={islandPackages.packages}
          buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
          className="bg-white/10"
          onPackageClick={handlePackageClick}
        />

        <PackageGrid
          title={content.asiaPackages.title}
          packages={content.asiaPackages.packages}
          buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
          className="bg-white/10"
          onPackageClick={handlePackageClick}
        />

        <TimelineSection />
        <ContactSection text={content} />
        <FooterSection />
      </div>
    </div>
  );
};

export default Index;
