
import { Navbar } from "@/components/Navbar";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from "../App";
import { ServicesList } from "@/components/home/ServicesList";
import { AsiaPackages } from "@/components/home/AsiaPackages";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const handleServiceClick = (service: string) => {
    switch (service) {
      case 'visas':
        navigate('/visas');
        break;
      case 'cars':
        navigate('/cars');
        break;
      default:
        navigate('/contact');
    }
  };

  const asiaContent = {
    en: {
      title: "East Asia Packages",
      subtitle: "Discover the charm of East Asia with our special packages",
      packages: [
        {
          title: "Malaysia Adventure",
          price: "8,400 SAR",
          duration: "10 Days",
          description: "Experience the perfect blend of modern cities and natural wonders across Selangor, Penang, and Kuala Lumpur",
          image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
        },
        {
          title: "Thailand Explorer",
          price: "7,500 SAR",
          duration: "10 Days",
          description: "Immerse yourself in Thai culture, pristine beaches, and incredible cuisine in Bangkok and Phuket",
          image: "/lovable-uploads/6c6fb04a-62d7-4ab4-8432-bb3200f4c947.png"
        },
        {
          title: "Indonesia Discovery",
          price: "9,200 SAR",
          duration: "12 Days",
          description: "Journey through the diverse landscapes and rich culture of Bali and Jakarta",
          image: "/lovable-uploads/75d3615f-19af-4a6a-8264-eb7f320a6c56.png"
        }
      ]
    },
    ar: {
      title: "باقات شرق آسيا",
      subtitle: "اكتشف سحر شرق آسيا مع باقاتنا المميزة",
      packages: [
        {
          title: "مغامرة ماليزيا",
          price: "8,400 ريال",
          duration: "10 أيام",
          description: "استمتع بمزيج مثالي من المدن الحديثة والمناظر الطبيعية الخلابة في سيلانجور وبينانج وكوالالمبور",
          image: "/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"
        },
        {
          title: "استكشف تايلند",
          price: "7,500 ريال",
          duration: "10 أيام",
          description: "انغمس في الثقافة التايلندية والشواطئ الخلابة والمأكولات الرائعة في بانكوك وبوكيت",
          image: "/lovable-uploads/6c6fb04a-62d7-4ab4-8432-bb3200f4c947.png"
        },
        {
          title: "اكتشف إندونيسيا",
          price: "9,200 ريال",
          duration: "12 يوم",
          description: "رحلة عبر المناظر الطبيعية المتنوعة والثقافة الغنية في بالي وجاكرتا",
          image: "/lovable-uploads/75d3615f-19af-4a6a-8264-eb7f320a6c56.png"
        }
      ]
    }
  };

  const currentContent = isEnglish ? asiaContent.en : asiaContent.ar;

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
        
        <ServicesList isEnglish={isEnglish} onServiceClick={handleServiceClick} />
        
        <AsiaPackages 
          isEnglish={isEnglish}
          packages={currentContent.packages}
          title={currentContent.title}
          subtitle={currentContent.subtitle}
        />
      </div>
    </div>
  );
};

export default Index;
