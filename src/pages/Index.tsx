
import { useContext } from "react";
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

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { content, islandPackages } = useHomeContent();

  const handlePackageClick = (packageData: any) => {
    // Special handling for island packages with predefined routes
    if (packageData.title.includes("المالديف") || 
        (typeof packageData.title === 'object' && packageData.title.ar?.includes("المالديف")) || 
        packageData.title.toLowerCase().includes("maldives") || 
        (typeof packageData.title === 'object' && packageData.title.en?.toLowerCase().includes("maldives"))) {
      navigate("/maldives-offer");
      return;
    }
    
    // Handle for Bali
    if (packageData.title.includes("بالي") || 
        (typeof packageData.title === 'object' && packageData.title.ar?.includes("بالي")) || 
        packageData.title.toLowerCase().includes("bali") || 
        (typeof packageData.title === 'object' && packageData.title.en?.toLowerCase().includes("bali"))) {
      navigate("/bali-magic");
      return;
    }
    
    // Handle for Seychelles
    if (packageData.title.includes("سيشل") || 
        (typeof packageData.title === 'object' && packageData.title.ar?.includes("سيشل")) || 
        packageData.title.toLowerCase().includes("seychelles") || 
        (typeof packageData.title === 'object' && packageData.title.en?.toLowerCase().includes("seychelles"))) {
      navigate("/seychelles-magic");
      return;
    }
    
    // Handle for Mauritius
    if (packageData.title.includes("موريشيوس") || 
        (typeof packageData.title === 'object' && packageData.title.ar?.includes("موريشيوس")) || 
        packageData.title.toLowerCase().includes("mauritius") || 
        (typeof packageData.title === 'object' && packageData.title.en?.toLowerCase().includes("mauritius"))) {
      navigate("/mauritius-magic");
      return;
    }
    
    // Handle different package destinations
    const titleToCheck = typeof packageData.title === 'object' 
      ? (isEnglish ? packageData.title.en : packageData.title.ar) 
      : packageData.title;
    
    if (titleToCheck.includes(isEnglish ? "vietnam" : "فيتنام")) {
      navigate("/vietnam-tour");
    } else if (titleToCheck.includes(isEnglish ? "austria" : "النمسا")) {
      navigate("/austria-tour");
    } else if (titleToCheck.includes(isEnglish ? "czech" : "التشيك")) {
      navigate("/czech-tour");
    } else if (titleToCheck.includes(isEnglish ? "switzerland" : "سويسرا")) {
      navigate("/switzerland-tour");
    } else if (titleToCheck.includes(isEnglish ? "spain" : "اسبانيا")) {
      navigate("/spain-tour");
    } else if (titleToCheck.includes(isEnglish ? "indonesia" : "إندونيسيا")) {
      navigate("/indonesia-packages");
    } else if (titleToCheck.includes(isEnglish ? "singapore" : "سنغافورة")) {
      navigate("/singapore-packages");
    } else if (titleToCheck.includes(isEnglish ? "paris" : "باريس")) {
      navigate("/paris-offer");
    } else if (packageData.link) {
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
        <ServicesSection text={content} />
        
        <PackageGrid
          title={content.hotDeals.title}
          packages={content.hotDeals.packages}
          buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
          className="bg-gradient-to-br from-black/40 to-[#33C3F0]/10"
          onPackageClick={handlePackageClick}
          showCornerLabels={true}
          showSaleLabels={true}
        />

        <PackageGrid
          title={islandPackages.title}
          packages={islandPackages.packages}
          buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
          className="bg-gradient-to-br from-[#33C3F0]/10 to-black/40"
          onPackageClick={handlePackageClick}
        />

        <PackageGrid
          title={content.asiaPackages.title}
          packages={content.asiaPackages.packages}
          buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
          className="bg-gradient-to-br from-black/40 to-[#33C3F0]/10"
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
