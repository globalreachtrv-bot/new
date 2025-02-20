
import { Menu, Globe, Phone, Search } from "lucide-react";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LanguageContext } from "../App";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";

// Search data structure
const searchData = {
  packages: [
    { title: "Maldives Magic", path: "/maldives" },
    { title: "Bali Package", path: "/bali-magic" },
    { title: "Seychelles Package", path: "/seychelles-magic" },
    { title: "Mauritius Package", path: "/mauritius-magic" },
    { title: "Poland Tour", path: "/poland-tour" },
    { title: "London Tour", path: "/london-tour" },
  ],
  visas: [
    { title: "Spain Visa", path: "/visas" },
    { title: "Russia Visa", path: "/visas" },
    { title: "China Visa", path: "/visas" },
    { title: "Mongolia Visa", path: "/visas" },
    { title: "India Visa", path: "/visas" },
    { title: "Dubai Visa", path: "/visas" },
  ],
  hotels: [
    { title: "Cairo Hotels", path: "/cairo-hotels" },
    { title: "Paris Hotels", path: "/paris-offer" },
    { title: "Moscow Hotels", path: "/moscow-offers" },
  ],
  cruises: [
    { title: "Italy Cruise", path: "/italy-cruise" },
    { title: "Barcelona Cruise", path: "/barcelona-cruise" },
  ]
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const { isEnglish, setIsEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const whatsappNumber = "966535199242";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const content = {
    en: {
      logo: "Fursan Najd Travel & Tourism",
      search: "Search packages, visas, hotels...",
      menu: {
        home: "Home",
        hotels: "Packages",
        flights: "Cruise",
        visas: "Visas",
        cars: "Cars",
        call: "Call Us"
      }
    },
    ar: {
      logo: "فرسان نجد للسياحة والسفر",
      search: "ابحث عن الباقات والتأشيرات والفنادق...",
      menu: {
        home: "الرئيسية",
        hotels: "الباقات",
        flights: "كروز",
        visas: "التأشيرات",
        cars: "السيارات",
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

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setShowResults(query.length > 0);
  };

  const getSearchResults = () => {
    const results: { title: string; path: string; category: string }[] = [];
    const query = searchQuery.toLowerCase();

    Object.entries(searchData).forEach(([category, items]) => {
      items.forEach(item => {
        if (item.title.toLowerCase().includes(query)) {
          results.push({ ...item, category });
        }
      });
    });

    return results;
  };

  const handleResultClick = (path: string) => {
    navigate(path);
    setSearchQuery("");
    setShowResults(false);
  };

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-16 justify-between">
          {/* Left section with menu and search */}
          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-[#33C3F0]">
                <Menu size={24} />
              </button>
            </div>
            
            <div className="relative hidden md:block">
              <div className="relative">
                <Input
                  type="text"
                  placeholder={text.search}
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-64 pl-10 bg-white/50"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>

              {showResults && (
                <div className="absolute mt-2 w-full bg-white rounded-md shadow-lg border border-gray-200 max-h-96 overflow-y-auto z-50">
                  {getSearchResults().map((result, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                      onClick={() => handleResultClick(result.path)}
                    >
                      <span className="text-xs text-gray-500 capitalize">{result.category}</span>
                      <span>{result.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden md:flex items-center gap-4">
              {/* Navigation buttons */}
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigate("/")}
              >
                {text.menu.home}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigate("/hotels")}
              >
                {text.menu.hotels}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigate("/flights")}
              >
                {text.menu.flights}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigate("/visas")}
              >
                {text.menu.visas}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => navigate("/cars")}
              >
                {text.menu.cars}
              </Button>
            </div>
          </div>

          {/* Center section with phone number */}
          <div className="flex-1 flex justify-center">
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

          {/* Right section with logo and language toggle */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png" 
                alt="Fursan Najd Logo" 
                className="h-12 w-auto"
              />
              <h1 className="text-2xl font-tajawal font-bold text-primary hidden md:block">
                {text.logo}
              </h1>
            </Link>
            
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button 
                onClick={toggleLanguage}
                variant="outline"
                className="flex items-center gap-2 font-tajawal text-gray-700 hover:bg-transparent hover:text-[#33C3F0] border-2 border-[#33C3F0] transition-colors bg-transparent"
                title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm hidden md:inline">
                  {isEnglish ? "العربية" : "English"}
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="flex flex-col space-y-4 pb-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder={text.search}
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-10 bg-white/50"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>

              {showResults && (
                <div className="w-full bg-white rounded-md shadow-lg border border-gray-200 max-h-96 overflow-y-auto">
                  {getSearchResults().map((result, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                      onClick={() => handleResultClick(result.path)}
                    >
                      <span className="text-xs text-gray-500 capitalize">{result.category}</span>
                      <span>{result.title}</span>
                    </button>
                  ))}
                </div>
              )}

              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => { navigate("/"); setIsOpen(false); }}
              >
                {text.menu.home}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => { navigate("/hotels"); setIsOpen(false); }}
              >
                {text.menu.hotels}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => { navigate("/flights"); setIsOpen(false); }}
              >
                {text.menu.flights}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => { navigate("/visas"); setIsOpen(false); }}
              >
                {text.menu.visas}
              </Button>
              <Button
                variant="ghost"
                className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
                onClick={() => { navigate("/cars"); setIsOpen(false); }}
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
