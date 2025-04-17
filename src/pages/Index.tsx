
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
import { BestHotelsSection } from "@/components/home/BestHotelsSection";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { content, islandPackages } = useHomeContent();

  const handlePackageClick = (packageData: any) => {
    // Special handling for island packages with predefined routes
    if (packageData.title.includes("المالديف") || packageData.title.toLowerCase().includes("maldives")) {
      navigate("/maldives-offer");
      return;
    }
    
    if (packageData.title.includes("بالي") || packageData.title.toLowerCase().includes("bali")) {
      navigate("/bali-magic");
      return;
    }
    
    if (packageData.title.includes("سيشل") || packageData.title.toLowerCase().includes("seychelles")) {
      navigate("/seychelles-magic");
      return;
    }
    
    if (packageData.title.includes("موريشيوس") || packageData.title.toLowerCase().includes("mauritius")) {
      navigate("/mauritius-magic");
      return;
    }
    
    // Handle different package destinations
    if (packageData.title.includes("فيتنام") || packageData.title.toLowerCase().includes("vietnam")) {
      navigate("/vietnam-tour");
    } else if (packageData.title.includes("النمسا") || packageData.title.toLowerCase().includes("austria")) {
      navigate("/austria-tour");
    } else if (packageData.title.includes("التشيك") || packageData.title.toLowerCase().includes("czech")) {
      navigate("/czech-tour");
    } else if (packageData.title.includes("سويسرا") || packageData.title.toLowerCase().includes("switzerland")) {
      navigate("/switzerland-tour");
    } else if (packageData.title.includes("اسبانيا") || packageData.title.toLowerCase().includes("spain")) {
      navigate("/spain-tour");
    } else if (packageData.title.includes("إندونيسيا") || packageData.title.toLowerCase().includes("indonesia")) {
      navigate("/indonesia-packages");
    } else if (packageData.title.includes("سنغافورة") || packageData.title.toLowerCase().includes("singapore")) {
      navigate("/singapore-packages");
    } else if (packageData.title.includes("باريس") || packageData.title.toLowerCase().includes("paris")) {
      navigate("/paris-offer");
    } else if (packageData.title.includes("اثيوبيا") || packageData.title.toLowerCase().includes("ethiopia")) {
      navigate("/ethiopia-packages");
    } else if (packageData.title.includes("صلالة") || packageData.title.toLowerCase().includes("salalah")) {
      navigate("/salalah-packages");
    } else if (packageData.title.includes("اوكرنيا") || packageData.title.toLowerCase().includes("ukraine")) {
      navigate("/ukraine-packages");
    } else if (packageData.title.includes("اذربيجان") || packageData.title.toLowerCase().includes("azerbaijan")) {
      navigate("/thailand-packages"); // Redirect Azerbaijan packages to the Thailand Packages page
    } else if (packageData.link) {
      navigate(packageData.link);
    } else {
      navigate("/package");
    }
  };

  // Handle clicking on hotel destinations
  const handleHotelDestinationClick = (destination: string) => {
    // Check if it's Turkey Hotels and navigate to Featured Hotels page
    if (destination.includes("تركيا") || destination.toLowerCase().includes("turkey")) {
      navigate("/featured-hotels");
    } 
    // Check if it's Dubai Hotels and navigate to Dubai Hotels page
    else if (destination.includes("دبي") || destination.toLowerCase().includes("dubai")) {
      navigate("/dubaihotels");
    }
    // Check if it's Bangkok Hotels
    else if (destination.includes("بانكوك") || destination.toLowerCase().includes("bangkok")) {
      navigate("/bangkokhotels");
    }
    // Check if it's Phuket Hotels
    else if (destination.includes("بوكت") || destination.toLowerCase().includes("phuket")) {
      navigate("/phukethotels");
    }
    // Check if it's Makkah & Madinah Hotels
    else if (destination.includes("مكة و المدينة") || destination.toLowerCase().includes("makkah & madinah")) {
      navigate("/maccahotels");
    }
    else {
      // For other hotels, we can also navigate to featured-hotels or implement different behavior later
      navigate("/featured-hotels");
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
          showSaleLabels={true}
        />
        
        {/* Best Hotels Section */}
        <BestHotelsSection
          title={isEnglish ? "Best Hotels" : "أفضل الفنادق"}
          onHotelClick={handleHotelDestinationClick}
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
