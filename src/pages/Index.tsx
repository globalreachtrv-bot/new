
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { Hotel, Plane, FileText, Car, Package } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";

const Index = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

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
          title: "Cruise Trips",
          desc: "Enjoy a luxury cruise between worlds of beauty and luxury"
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
          title: "رحلات كروز",
          desc: "استمتع برحلة بحرية فاخرة بين عوالم الجمال والرفاهية"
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
      }
    }
  };

  // Update navigation handlers
  const handleDestinationClick = (destination: string) => {
    switch(destination.toLowerCase()) {
      case 'poland': 
        navigate('/poland-tour');
        break;
      case 'austria': 
        navigate('/austria');
        break;
      case 'italy': 
        navigate('/italy');
        break;
      case 'switzerland': 
        navigate('/switzerland');
        break;
      case 'spain': 
        navigate('/spain');
        break;
      case 'germany': 
        navigate('/germany');
        break;
      case 'russia': 
        navigate('/russia');
        break;
      case 'czech republic': 
        navigate('/czechrepublic');
        break;
      case 'netherlands': 
        navigate('/netherlands');
        break;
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
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      
      <div className="relative">
        <Navbar />
        
        {/* Services Section */}
        <section className="py-24 px-4 bg-white/5 backdrop-blur-md">
          <div className="container mx-auto">
            <h2 className="text-4xl font-tajawal font-bold text-white text-center mb-16">
              {text.services.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
              <ServiceCard
                title={text.services.hotel.title}
                description={text.services.hotel.desc}
                icon={<Hotel className="w-8 h-8 text-accent" />}
                onClick={() => {}}
              />
              <ServiceCard
                title={text.services.flight.title}
                description={text.services.flight.desc}
                icon={<Plane className="w-8 h-8 text-accent" />}
                onClick={() => {}}
              />
              <ServiceCard
                title={text.services.visa.title}
                description={text.services.visa.desc}
                icon={<FileText className="w-8 h-8 text-accent" />}
                onClick={() => handleDestinationClick('visas')}
              />
              <ServiceCard
                title={text.services.car.title}
                description={text.services.car.desc}
                icon={<Car className="w-8 h-8 text-accent" />}
                onClick={() => handleDestinationClick('cars')}
              />
              <ServiceCard
                title={text.services.package.title}
                description={text.services.package.desc}
                icon={<Package className="w-8 h-8 text-accent" />}
                onClick={() => {}}
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 bg-gradient-to-t from-black/80 to-transparent text-center">
          <div className="container mx-auto">
            <div className="flex justify-center gap-6 mb-4">
              <a
                href="https://www.snapchat.com/add/fursnajd"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.109.401.195.3.13.677.274 1.067.404.82.27 1.404.402 1.781.403.381.001.659-.103.863-.441.126-.21.167-.4.167-.645 0-.244-.039-.404-.091-.545-.054-.143-.116-.306-.195-.502l-.022-.056c-.13-.324-.301-.75-.301-1.156 0-.418.155-.66.439-.759.157-.053.369-.069.618-.069.304 0 .677.046 1.036.138.507.13.85.292 1.016.498.166.207.262.492.262.854 0 .338-.071.688-.201 1.04-.276.748-.772 1.385-1.477 1.893-.74.537-1.685.824-2.81.854-.093.003-.187.004-.281.004-1.289 0-2.392-.318-3.135-.904-.077.511-.231 1.198-.491 2.058-.326 1.075-.744 2.19-.933 2.756-.02.06-.034.103-.044.134l-.154.463c-.339.996-.699 2.064-1.019 3.175-.273.947-.496 1.901-.6 2.759 1.51.95 3.266 1.453 5.063 1.453 5.383 0 9.747-4.364 9.747-9.747S17.589.793 12.206.793z"/>
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@fursnajd"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@fursnajd"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/fursnajd"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
            <p className="text-white/80 text-sm">
              © 2025 فرسان نجد للسياحة والسفر fursnajd/ كل الحقوق محفوظة
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
