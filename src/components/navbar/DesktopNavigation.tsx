
import { Menu, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { NavItem, NavServiceItem } from "@/types/admin";

interface DesktopNavigationProps {
  menuItems: NavItem[];
  services: NavServiceItem[];
  specialOffers: NavServiceItem[];
  isEnglish: boolean;
  currentPath: string;
}

export const DesktopNavigation = ({ 
  menuItems, 
  services,
  specialOffers,
  isEnglish,
  currentPath
}: DesktopNavigationProps) => {
  
  const isActive = (path: string) => {
    return currentPath === path;
  };

  return (
    <div className="hidden lg:flex items-center space-x-2 space-x-reverse">
      {/* Home */}
      <Link 
        to="/" 
        className={`px-3 py-2 hover:text-primary font-tajawal text-base ${isActive("/") ? "text-primary" : ""}`}
      >
        {isEnglish ? "Home" : "الرئيسية"}
      </Link>
      
      {/* Destinations dropdown */}
      <div className="relative group px-3 py-2">
        <button className="flex items-center hover:text-primary">
          <span className="font-tajawal text-base">{isEnglish ? "Various Packages" : "باكجات متنوعة"}</span>
          <ChevronDown className="w-4 h-4 mr-1" />
        </button>
        
        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
          <div className="py-2 font-tajawal">
            {menuItems.map((item, index) => (
              <Link 
                key={index}
                to={item.link || "#"} 
                className={`block px-4 py-2 text-gray-800 hover:bg-gray-100 ${isActive(item.link || "") ? "bg-gray-100" : ""}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      
      {/* Services dropdown */}
      <div className="relative group px-3 py-2">
        <button className="flex items-center hover:text-primary">
          <span className="font-tajawal text-base">{isEnglish ? "Our Services" : "خدماتنا"}</span>
          <ChevronDown className="w-4 h-4 mr-1" />
        </button>
        
        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
          <div className="py-2 font-tajawal">
            {services.map((item, index) => (
              <Link 
                key={index}
                to={item.link || "#"} 
                className={`block px-4 py-2 text-gray-800 hover:bg-gray-100 ${isActive(item.link || "") ? "bg-gray-100" : ""}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      
      {/* Special offers dropdown */}
      <div className="relative group px-3 py-2">
        <button className="flex items-center hover:text-primary">
          <span className="font-tajawal text-base">{isEnglish ? "Special Offers" : "عروض مميزة"}</span>
          <ChevronDown className="w-4 h-4 mr-1" />
        </button>
        
        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
          <div className="py-2 font-tajawal">
            {specialOffers.map((item, index) => (
              <Link 
                key={index}
                to={item.link || "#"} 
                className={`block px-4 py-2 text-gray-800 hover:bg-gray-100 ${isActive(item.link || "") ? "bg-gray-100" : ""}`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      
      {/* Contact */}
      <Link 
        to="/contact-us" 
        className={`px-3 py-2 hover:text-primary font-tajawal text-base ${isActive("/contact-us") ? "text-primary" : ""}`}
      >
        {isEnglish ? "Contact Us" : "اتصل بنا"}
      </Link>
    </div>
  );
};
