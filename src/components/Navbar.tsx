import { Menu, Globe, Phone } from "lucide-react";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isEnglish, setIsEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const whatsappNumber = "966535199242";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const content = {
    en: {
      logo: "Fursan Najd Travel & Tourism",
      menu: {
        home: "Home",
        hotels: "Packages",
        flights: "Cruise",
        visas: "Visas",
        cars: "Cars",
        news: "News Manager",
        call: "Call Us"
      }
    },
    ar: {
      logo: "فرسان نجد للسياحة والسفر",
      menu: {
        home: "الرئيسية",
        hotels: "الباقات",
        flights: "كروز",
        visas: "التأشيرات",
        cars: "السيارات",
        news: "إدارة الأخبار",
        call: "اتصل بنا"
      }
    }
  };

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
    document.documentElement.dir = isEnglish ? 'rtl' : 'ltr';
    document.documentElement.lang = isEnglish ? 'ar' : 'en';
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const navigateToPage = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link to="/">
              <img 
                src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png" 
                alt="Fursan Najd Logo" 
                className="h-12 w-auto"
              />
            </Link>
            <h1 className="text-2xl font-tajawal font-bold text-primary">{text.logo}</h1>
          </div>
          
          <div className="hidden md:flex flex-1 justify-center">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="default"
                className="font-tajawal bg-[#33C3F0] hover:bg-[#33C3F0]/90 text-white px-6 rounded-full flex items-center gap-2"
                asChild
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <Phone className="w-4 h-4" />
                  0535199242
                </a>
              </Button>
            </motion.div>
          </div>

          <div className={`hidden md:flex items-center gap-4`}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="outline"
                className="font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                onClick={() => navigateToPage("/")}
              >
                {text.menu.home}
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="outline"
                className="font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                onClick={() => navigateToPage("/hotels")}
              >
                {text.menu.hotels}
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="outline"
                className="font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                onClick={() => navigateToPage("/flights")}
              >
                {text.menu.flights}
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="outline"
                className="font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                onClick={() => navigateToPage("/visas")}
              >
                {text.menu.visas}
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="outline"
                className="font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                onClick={() => navigateToPage("/cars")}
              >
                {text.menu.cars}
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="outline"
                className="font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                onClick={() => navigateToPage("/news-manager")}
              >
                {text.menu.news}
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button 
                onClick={toggleLanguage}
                variant="outline"
                className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm">
                  {isEnglish ? "العربية" : "English"}
                </span>
              </Button>
            </motion.div>
          </div>
          
          <div className="md:hidden flex items-center gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#33C3F0] text-white px-4 py-2 rounded-full flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">0535199242</span>
            </a>

            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1"
              title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
            >
              <Globe className="w-5 h-5 text-[#33C3F0]" />
            </button>
            
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#33C3F0]">
              <Menu size={24} />
            </button>
          </div>
        </div>
        
        {isOpen && (
          <div className="md:hidden">
            <div className="flex flex-col space-y-4 pb-4">
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigateToPage("/")}
              >
                {text.menu.home}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigateToPage("/hotels")}
              >
                {text.menu.hotels}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigateToPage("/flights")}
              >
                {text.menu.flights}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigateToPage("/visas")}
              >
                {text.menu.visas}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigateToPage("/cars")}
              >
                {text.menu.cars}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
