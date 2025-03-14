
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
import { africaPackages } from "@/data/packages/africaPackages";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { content, islandPackages } = useHomeContent();

  const handlePackageClick = (packageData: any) => {
    // Update any "/package" links to "/packages2" if needed
    if (packageData.link === "/package") {
      navigate("/packages2");
    } else if (packageData.link === "/package2") {
      navigate("/packages2");
    } else if (packageData.link) {
      navigate(packageData.link);
    }
  };

  // Convert africaPackages to the format expected by PackageGrid
  const formattedAfricaPackages = africaPackages.map(pkg => ({
    id: pkg.id.toString(),
    title: pkg.title,
    description: pkg.description.join(', '), // Convert array to string
    price: pkg.price,
    image: pkg.image,
    link: "/packages2"
  }));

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

        <PackageGrid
          title={isEnglish ? "Africa & Europe Packages" : "باقات أفريقيا وأوروبا"}
          packages={formattedAfricaPackages}
          buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
          className="bg-gradient-to-br from-[#33C3F0]/10 to-black/40"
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
