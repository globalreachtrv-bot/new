
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { Hotel, Plane, FileText, Car, Package } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LanguageContext } from "../App";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  // Text content based on language
  const content = {
    en: {
      hero: {
        title: "Discover the World with Us",
        subtitle: "We provide comprehensive travel services for an unforgettable journey"
      },
      services: {
        title: "Our Services",
        hotel: {
          title: "Hotel Booking",
          desc: "Choose from thousands of hotels worldwide at the best prices"
        },
        flight: {
          title: "Flight Booking",
          desc: "Book your flight with top international airlines"
        },
        visa: {
          title: "Visas",
          desc: "We help you obtain travel visas easily"
        },
        car: {
          title: "Car Rental",
          desc: "Rent your favorite car anywhere in the world"
        },
        package: {
          title: "Travel Packages",
          desc: "Complete travel packages including flights, hotels, and activities"
        }
      },
      contact: {
        title: "Contact Us",
        subtitle: "We're here to help you plan your next trip",
        button: "Contact Us"
      }
    },
    ar: {
      hero: {
        title: "اكتشف العالم معنا",
        subtitle: "نقدم لك خدمات سفر متكاملة لتستمتع برحلة لا تُنسى"
      },
      services: {
        title: "خدماتنا",
        hotel: {
          title: "حجز الفنادق",
          desc: "اختر من بين آلاف الفنادق حول العالم بأفضل الأسعار"
        },
        flight: {
          title: "حجز الطيران",
          desc: "احجز رحلتك مع أفضل شركات الطيران العالمية"
        },
        visa: {
          title: "التأشيرات",
          desc: "نساعدك في الحصول على تأشيرات السفر بسهولة"
        },
        car: {
          title: "تأجير السيارات",
          desc: "استأجر سيارتك المفضلة في أي مكان حول العالم"
        },
        package: {
          title: "الباقات السياحية",
          desc: "باقات سفر متكاملة تشمل الطيران والفنادق والأنشطة"
        }
      },
      contact: {
        title: "تواصل معنا",
        subtitle: "نحن هنا لمساعدتك في تخطيط رحلتك القادمة",
        button: "اتصل بنا"
      }
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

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
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/50" />
      
      {/* Content */}
      <div className="relative">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-tajawal font-bold text-white mb-6 animate-fade-up">
              {text.hero.title}
            </h1>
            <p className="text-xl text-gray-100 font-tajawal max-w-2xl mx-auto mb-12 animate-fade-up">
              {text.hero.subtitle}
            </p>
          </div>
        </section>

        {/* Services Section - Now with transparent background */}
        <section className="py-20 px-4 bg-transparent backdrop-blur-sm">
          <div className="container mx-auto">
            <h2 className="text-3xl font-tajawal font-bold text-white text-center mb-12">
              {text.services.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              <ServiceCard
                title={text.services.hotel.title}
                description={text.services.hotel.desc}
                icon={<Hotel className="w-6 h-6 text-accent" />}
              />
              <ServiceCard
                title={text.services.flight.title}
                description={text.services.flight.desc}
                icon={<Plane className="w-6 h-6 text-accent" />}
              />
              <ServiceCard
                title={text.services.visa.title}
                description={text.services.visa.desc}
                icon={<FileText className="w-6 h-6 text-accent" />}
              />
              <ServiceCard
                title={text.services.car.title}
                description={text.services.car.desc}
                icon={<Car className="w-6 h-6 text-accent" />}
              />
              <ServiceCard
                title={text.services.package.title}
                description={text.services.package.desc}
                icon={<Package className="w-6 h-6 text-accent" />}
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-4 bg-black/50">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-tajawal font-bold text-white mb-8">
              {text.contact.title}
            </h2>
            <p className="text-xl text-gray-200 font-tajawal mb-8">
              {text.contact.subtitle}
            </p>
            <Button 
              onClick={() => navigate('/contact')}
              className="bg-accent text-white font-tajawal font-medium px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors"
            >
              {text.contact.button}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
