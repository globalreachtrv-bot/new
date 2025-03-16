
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
import { supabase } from "@/integrations/supabase/client";
import { NewsTicker } from "@/components/home/NewsTicker";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { content, islandPackages } = useHomeContent();
  const [sectionVisibility, setSectionVisibility] = useState({
    services: true,
    deals: true,
    islands: true,
    asia: true
  });

  useEffect(() => {
    // Fetch section visibility settings
    const fetchVisibilitySettings = async () => {
      try {
        const sections = ['services', 'deals', 'islands', 'asia'];
        const visibility = { ...sectionVisibility };
        
        for (const section of sections) {
          const { data, error } = await supabase
            .from('website_content')
            .select('content')
            .eq('section', section)
            .single();
            
          if (error) {
            console.error(`Error fetching ${section} visibility:`, error);
            continue;
          }
          
          // Update visibility state if the section has a visibility property
          if (data && data.content && typeof data.content === 'object') {
            const content = data.content as any;
            if (content.visible !== undefined) {
              visibility[section as keyof typeof visibility] = content.visible;
            }
          }
        }
        
        setSectionVisibility(visibility);
      } catch (error) {
        console.error('Error fetching section visibility:', error);
      }
    };
    
    fetchVisibilitySettings();
  }, []);

  const handlePackageClick = (packageData: any) => {
    // Update all package links to go to /package
    if (packageData.link) {
      navigate(packageData.link);
    } else {
      navigate("/package");
    }
  };

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
      
      <div className="relative">
        <Navbar />
        <HeroSection text={content} />
        <NewsTicker />
        
        {sectionVisibility.services && (
          <ServicesSection text={content} />
        )}
        
        {sectionVisibility.deals && (
          <PackageGrid
            title={content.hotDeals.title}
            packages={content.hotDeals.packages}
            buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
            className="bg-gradient-to-br from-black/40 to-[#33C3F0]/10"
            onPackageClick={handlePackageClick}
            showCornerLabels={true}
            showSaleLabels={true}
          />
        )}

        {sectionVisibility.islands && (
          <PackageGrid
            title={islandPackages.title}
            packages={islandPackages.packages}
            buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
            className="bg-gradient-to-br from-[#33C3F0]/10 to-black/40"
            onPackageClick={handlePackageClick}
          />
        )}

        {sectionVisibility.asia && (
          <PackageGrid
            title={content.asiaPackages.title}
            packages={content.asiaPackages.packages}
            buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
            className="bg-gradient-to-br from-black/40 to-[#33C3F0]/10"
            onPackageClick={handlePackageClick}
          />
        )}

        <TimelineSection />
        <ContactSection text={content} />
        <FooterSection />
      </div>
    </div>
  );
};

export default Index;
