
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

        <PackageGrid
          title={isEnglish ? "European Packages" : "باقات أوروبا"}
          packages={[
            {
              title: isEnglish ? "Austria Tour" : "باقة النمسا",
              description: isEnglish ? "Explore Vienna, Salzburg and the Alps" : "استكشف فيينا، سالزبورغ وجبال الألب",
              price: isEnglish ? "Starting from 8,500 SAR" : "تبدأ من 8,500 ريال",
              image: "/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png"
            },
            {
              title: isEnglish ? "Switzerland Tour" : "باقة سويسرا",
              description: isEnglish ? "Discover Alpine beauty and Swiss charm" : "اكتشف جمال جبال الألب والسحر السويسري",
              price: isEnglish ? "Starting from 9,200 SAR" : "تبدأ من 9,200 ريال",
              image: "/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"
            },
            {
              title: isEnglish ? "Czech Republic Tour" : "باقة جمهورية التشيك",
              description: isEnglish ? "Explore Prague and historic Czech towns" : "استكشف براغ والمدن التشيكية التاريخية",
              price: isEnglish ? "Starting from 7,800 SAR" : "تبدأ من 7,800 ريال",
              image: "/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png"
            },
            {
              title: isEnglish ? "Spain Tour" : "باقة اسبانيا",
              description: isEnglish ? "Discover Madrid, Barcelona and Andalusia" : "اكتشف مدريد، برشلونة والأندلس",
              price: isEnglish ? "Starting from 8,900 SAR" : "تبدأ من 8,900 ريال",
              image: "/lovable-uploads/e7c8472a-a17e-434f-955d-bfb378c40368.png"
            }
          ]}
          buttonText={isEnglish ? "Discover Now" : "اكتشف الآن"}
          className="bg-gradient-to-br from-[#33C3F0]/10 to-black/40"
          onPackageClick={handlePackageClick}
        />

        <PackageGrid
          title={isEnglish ? "Vietnam Packages" : "باقات فيتنام"}
          packages={[
            {
              title: isEnglish ? "Vietnam Experience" : "باكج فيتنام",
              description: isEnglish ? "10 days tour including Hanoi, Halong Bay, Da Lat, Ho Chi Minh City" : "باكج فيتنام 10 ايام\nهانوي – خليج هالونغ – دالات – مدينة هو شي منه",
              price: isEnglish ? "7,600 SAR" : "7,600 ريال",
              image: "/lovable-uploads/ec028f30-10d5-4b62-8969-dd2d127dce50.png"
            }
          ]}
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
