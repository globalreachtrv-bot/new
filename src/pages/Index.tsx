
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
import { PromotionalBanner } from "@/components/announcements/PromotionalBanner";
import { VisaNewsTicker } from "@/components/announcements/VisaNewsTicker";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { content, islandPackages } = useHomeContent();

  const handlePackageClick = (packageTitle: string) => {
    if (packageTitle === (isEnglish ? "Cairo Nights" : "ليالي القاهرة")) {
      navigate('/cairo-hotels');
    } else if (packageTitle === (isEnglish ? "Romance in Paris" : "رومانسية باريس")) {
      navigate('/paris-offer');
    } else if (packageTitle === (isEnglish ? "Russia Beauty" : "جمال روسيا")) {
      navigate('/moscow-offers');
    } else if (packageTitle === (isEnglish ? "London Joy" : "متعة لندن")) {
      navigate('/london-tour');
    } else if (packageTitle === (isEnglish ? "Maldives Dream" : "حلم المالديف")) {
      navigate('/maldives-offer');
    } else if (packageTitle === (isEnglish ? "Bali Serenity" : "سحر بالي")) {
      navigate('/bali-magic');
    } else if (packageTitle === (isEnglish ? "Mauritius Magic" : "سحر موريشيوس")) {
      navigate('/mauritius-magic');
    } else if (packageTitle === (isEnglish ? "Seychelles Wonder" : "روعة السيشل")) {
      navigate('/seychelles-magic');
    } else if (packageTitle === (isEnglish ? "Indonesia Paradise" : "إندونيسيا")) {
      navigate('/indonesia-packages');
    } else if (packageTitle === (isEnglish ? "Thailand Adventure" : "تايلند")) {
      navigate('/thailand-packages');
    } else if (packageTitle === (isEnglish ? "Malaysia Experience" : "ماليزيا")) {
      navigate('/malaysia-packages');
    } else if (packageTitle === (isEnglish ? "Singapore Discovery" : "سنغافورة")) {
      navigate('/singapore-packages');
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
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      
      {/* Content */}
      <div className="relative">
        <Navbar />
        <PromotionalBanner text="عروض الخطوط السعودية إلى دبي - أسعار تبدأ من 700 ريال" />
        <VisaNewsTicker />
        <HeroSection text={content} />
        <ServicesSection text={content} />
        
        <PackageGrid
          title={content.hotDeals.title}
          packages={content.hotDeals.packages}
          buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
          className="bg-white/10"
          onPackageClick={handlePackageClick}
        />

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
