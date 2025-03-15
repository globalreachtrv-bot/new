
import { Menu, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

interface OffersDropdown {
  egyptOffer: string;
  parisOffer: string;
  londonOffer: string;
  moscowOffer: string;
}

interface MenuItems {
  home: string;
  tourismPackages: string;
  monthlyOffers: string;
  visas: string;
  cars: string;
  cruise: string;
  call: string;
}

interface DesktopNavigationProps {
  menuItems: MenuItems;
  offersDropdown: OffersDropdown;
  isEnglish: boolean;
  currentPath: string;
}

export const DesktopNavigation = ({ 
  menuItems, 
  offersDropdown,
  isEnglish,
  currentPath
}: DesktopNavigationProps) => {
  
  const isActive = (path: string) => {
    return currentPath === path;
  };

  return (
    <div className="hidden lg:flex items-center space-x-2 space-x-reverse">
      {/* الصفحة الرئيسية */}
      <Link 
        to="/" 
        className={`px-3 py-2 hover:text-primary font-tajawal text-base font-bold ${isActive("/") ? "text-primary" : ""}`}
      >
        {menuItems.home}
      </Link>
      
      {/* العروض الشهرية */}
      <div className="relative group px-3 py-2">
        <button className="flex items-center hover:text-primary">
          <span className="font-tajawal text-base font-bold">{menuItems.monthlyOffers}</span>
          <ChevronDown className="w-4 h-4 mr-1" />
        </button>
        
        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
          <div className="py-2 font-tajawal">
            <Link 
              to="/cairo-hotels" 
              className={`block px-4 py-2 text-gray-800 hover:bg-gray-100 ${isActive("/cairo-hotels") ? "bg-gray-100" : ""}`}
            >
              {offersDropdown.egyptOffer}
            </Link>
            <Link 
              to="/paris-offer" 
              className={`block px-4 py-2 text-gray-800 hover:bg-gray-100 ${isActive("/paris-offer") ? "bg-gray-100" : ""}`}
            >
              {offersDropdown.parisOffer}
            </Link>
            <Link 
              to="/london-tour" 
              className={`block px-4 py-2 text-gray-800 hover:bg-gray-100 ${isActive("/london-tour") ? "bg-gray-100" : ""}`}
            >
              {offersDropdown.londonOffer}
            </Link>
            <Link 
              to="/moscow-offers" 
              className={`block px-4 py-2 text-gray-800 hover:bg-gray-100 ${isActive("/moscow-offers") ? "bg-gray-100" : ""}`}
            >
              {offersDropdown.moscowOffer}
            </Link>
          </div>
        </div>
      </div>
      
      {/* الباقات العالمية */}
      <Link 
        to="/package" 
        className={`px-3 py-2 hover:text-primary font-tajawal text-base font-bold ${isActive("/package") ? "text-primary" : ""}`}
      >
        {menuItems.tourismPackages}
      </Link>
      
      {/* التأشيرات */}
      <Link 
        to="/visas" 
        className={`px-3 py-2 hover:text-primary font-tajawal text-base font-bold ${isActive("/visas") ? "text-primary" : ""}`}
      >
        {menuItems.visas}
      </Link>
      
      {/* السيارات */}
      <Link 
        to="/cars" 
        className={`px-3 py-2 hover:text-primary font-tajawal text-base font-bold ${isActive("/cars") ? "text-primary" : ""}`}
      >
        {menuItems.cars}
      </Link>
      
      {/* الرحلات البحرية */}
      <Link 
        to="/cruises" 
        className={`px-3 py-2 hover:text-primary font-tajawal text-base font-bold ${isActive("/cruises") ? "text-primary" : ""}`}
      >
        {menuItems.cruise}
      </Link>
      
      {/* اتصل بنا */}
      <Link 
        to="/contact-us" 
        className={`px-3 py-2 hover:text-primary font-tajawal text-base font-bold ${isActive("/contact-us") ? "text-primary" : ""}`}
      >
        {menuItems.call}
      </Link>
    </div>
  );
};
