
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type MenuItems = {
  home: string;
  monthlyOffers: string;
  tourismPackages: string;
  cruise: string;
  visas: string;
  cars: string;
  call: string;
};

type OffersDropdown = {
  egyptOffer: string;
  parisOffer: string;
  londonOffer: string;
  moscowOffer: string;
};

interface DesktopNavigationProps {
  menuItems: MenuItems;
  offersDropdown: OffersDropdown;
  isEnglish: boolean;
  currentPath: string;
}

export const DesktopNavigation = ({ 
  menuItems, 
  offersDropdown,
  currentPath
}: DesktopNavigationProps) => {
  
  const isActive = (path: string) => {
    return currentPath === path;
  };

  return (
    <div className="hidden md:flex items-center">
      <ul className="flex space-x-6">
        {/* Call Us */}
        <li>
          <Link to="/contact" className="text-gray-800 hover:text-primary font-tajawal transition-colors">
            {menuItems.call}
          </Link>
        </li>
        
        {/* Cars */}
        <li>
          <Link to="/cars" className={`text-gray-800 hover:text-primary font-tajawal transition-colors ${isActive('/cars') ? 'font-bold text-primary' : ''}`}>
            {menuItems.cars}
          </Link>
        </li>
        
        {/* Visas */}
        <li>
          <Link to="/visa-services" className={`text-gray-800 hover:text-primary font-tajawal transition-colors ${isActive('/visa-services') ? 'font-bold text-primary' : ''}`}>
            {menuItems.visas}
          </Link>
        </li>
        
        {/* Cruise */}
        <li>
          <Link to="/cruise" className={`text-gray-800 hover:text-primary font-tajawal transition-colors ${isActive('/cruise') ? 'font-bold text-primary' : ''}`}>
            {menuItems.cruise}
          </Link>
        </li>
        
        {/* Tourism Packages */}
        <li>
          <Link to="/packages-gallery" className={`text-gray-800 hover:text-primary font-tajawal transition-colors ${isActive('/packages-gallery') ? 'font-bold text-primary' : ''}`}>
            {menuItems.tourismPackages}
          </Link>
        </li>
        
        {/* Monthly Offers - with Dropdown */}
        <li>
          <Popover>
            <PopoverTrigger asChild>
              <button className="flex items-center text-gray-800 hover:text-primary font-tajawal transition-colors">
                {menuItems.monthlyOffers}
                <ChevronDown className="h-4 w-4 mr-0 ml-1" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-2">
              <div className="flex flex-col space-y-1">
                <Link 
                  to="/cairo-hotels" 
                  className="p-2 hover:bg-gray-100 rounded transition-colors font-tajawal"
                >
                  {offersDropdown.egyptOffer}
                </Link>
                <Link 
                  to="/paris-offer" 
                  className="p-2 hover:bg-gray-100 rounded transition-colors font-tajawal"
                >
                  {offersDropdown.parisOffer}
                </Link>
                <Link 
                  to="/london-tour" 
                  className="p-2 hover:bg-gray-100 rounded transition-colors font-tajawal"
                >
                  {offersDropdown.londonOffer}
                </Link>
                <Link 
                  to="/moscow-offers" 
                  className="p-2 hover:bg-gray-100 rounded transition-colors font-tajawal"
                >
                  {offersDropdown.moscowOffer}
                </Link>
              </div>
            </PopoverContent>
          </Popover>
        </li>
        
        {/* Home */}
        <li>
          <Link to="/" className={`text-gray-800 hover:text-primary font-tajawal transition-colors ${isActive('/') ? 'font-bold text-primary' : ''}`}>
            {menuItems.home}
          </Link>
        </li>
      </ul>
    </div>
  );
};
