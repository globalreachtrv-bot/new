
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, Package, MapPin, Palmtree, Plane } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuGroup, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { useState, useContext } from "react";
import { LanguageContext } from "../../App";

interface NavigationMenuProps {
  menuItems: {
    home: string;
    hotels: string;
    flights: string;
    visas: string;
    cars: string;
  };
  onItemClick?: () => void;
}

export const NavigationMenu = ({ menuItems, onItemClick }: NavigationMenuProps) => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleNavigation = (path: string) => {
    navigate(path);
    onItemClick?.();
    setOpenDropdown(null);
  };

  const menuItemVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const offersDropdownContent = {
    en: {
      label: "Offers",
      sections: {
        egypt: "Egypt Offers",
        europe: "Europe Offers",
        asia: "Asia Offers",
        islands: "Island Offers"
      },
      items: {
        egypt: [
          { name: "Cairo Hotels", path: "/cairo-hotels" }
        ],
        europe: [
          { name: "Paris Offers", path: "/paris-offer" },
          { name: "Moscow Offers", path: "/moscow-offers" },
          { name: "London Offers", path: "/london-tour" }
        ],
        asia: [
          { name: "Indonesia Offers", path: "/indonesia-packages" },
          { name: "Thailand Offers", path: "/thailand-packages" },
          { name: "Malaysia Offers", path: "/malaysia-packages" },
          { name: "Singapore Offers", path: "/singapore-packages" }
        ],
        islands: [
          { name: "Maldives Offers", path: "/maldives-offer" },
          { name: "Bali Offers", path: "/bali-magic" },
          { name: "Mauritius Offers", path: "/mauritius-magic" },
          { name: "Seychelles Offers", path: "/seychelles-magic" }
        ]
      }
    },
    ar: {
      label: "العروض",
      sections: {
        egypt: "عروض مصر",
        europe: "عروض أوروبا",
        asia: "عروض آسيا",
        islands: "عروض الجزر"
      },
      items: {
        egypt: [
          { name: "فنادق القاهرة", path: "/cairo-hotels" }
        ],
        europe: [
          { name: "عروض باريس", path: "/paris-offer" },
          { name: "عروض موسكو", path: "/moscow-offers" },
          { name: "عروض لندن", path: "/london-tour" }
        ],
        asia: [
          { name: "عروض إندونيسيا", path: "/indonesia-packages" },
          { name: "عروض تايلاند", path: "/thailand-packages" },
          { name: "عروض ماليزيا", path: "/malaysia-packages" },
          { name: "عروض سنغافورة", path: "/singapore-packages" }
        ],
        islands: [
          { name: "عروض المالديف", path: "/maldives-offer" },
          { name: "عروض بالي", path: "/bali-magic" },
          { name: "عروض موريشيوس", path: "/mauritius-magic" },
          { name: "عروض سيشل", path: "/seychelles-magic" }
        ]
      }
    }
  };

  const packagesDropdownContent = {
    en: {
      label: "Europe Packages",
      items: [
        { name: "Switzerland Package", path: "/switzerland-tour" },
        { name: "Austria Package", path: "/austria-tour" },
        { name: "Italy Package", path: "/italy-tour" },
        { name: "Russia Package", path: "/russia-tour" },
        { name: "Spain Package", path: "/spain-tour" },
        { name: "Poland Package", path: "/poland-tour" },
        { name: "Czech Republic Package", path: "/czech-tour" },
        { name: "Netherlands Package", path: "/netherlands-tour" }
      ]
    },
    ar: {
      label: "باقات أوروبا",
      items: [
        { name: "باقة سويسرا", path: "/switzerland-tour" },
        { name: "باقة النمسا", path: "/austria-tour" },
        { name: "باقة إيطاليا", path: "/italy-tour" },
        { name: "باقة روسيا", path: "/russia-tour" },
        { name: "باقة إسبانيا", path: "/spain-tour" },
        { name: "باقة بولندا", path: "/poland-tour" },
        { name: "باقة جمهورية التشيك", path: "/czech-tour" },
        { name: "باقة هولندا", path: "/netherlands-tour" }
      ]
    }
  };

  const dropdownTextContent = isEnglish ? 
    { offers: offersDropdownContent.en, packages: packagesDropdownContent.en } : 
    { offers: offersDropdownContent.ar, packages: packagesDropdownContent.ar };

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/")}
        >
          {menuItems.home}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <DropdownMenu
          open={openDropdown === 'offers'}
          onOpenChange={(open) => setOpenDropdown(open ? 'offers' : null)}
        >
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
            >
              {dropdownTextContent.offers.label} <ChevronDown className="w-4 h-4 ms-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            className="w-64 bg-white/95 backdrop-blur-sm border border-gray-200 shadow-lg rounded-xl p-2 z-50"
            align={isEnglish ? "end" : "start"}
            side="bottom"
          >
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <Palmtree className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.offers.sections.islands}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.offers.items.islands.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  {item.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            
            <DropdownMenuSeparator className="my-1" />
            
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.offers.sections.europe}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.offers.items.europe.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  {item.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            
            <DropdownMenuSeparator className="my-1" />
            
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <Plane className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.offers.sections.asia}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.offers.items.asia.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  {item.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            
            <DropdownMenuSeparator className="my-1" />
            
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.offers.sections.egypt}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.offers.items.egypt.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  {item.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <DropdownMenu
          open={openDropdown === 'packages'}
          onOpenChange={(open) => setOpenDropdown(open ? 'packages' : null)}
        >
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
            >
              {dropdownTextContent.packages.label} <ChevronDown className="w-4 h-4 ms-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            className="w-60 bg-white/95 backdrop-blur-sm border border-gray-200 shadow-lg rounded-xl p-2 z-50"
            align={isEnglish ? "end" : "start"}
            side="bottom"
          >
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <Package className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.packages.label}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.packages.items.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  {item.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/cruise")}
        >
          {menuItems.flights}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/visas")}
        >
          {menuItems.visas}
        </Button>
      </motion.div>

      <motion.div
        variants={menuItemVariants}
        whileHover="hover"
      >
        <Button
          variant="ghost"
          className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
          onClick={() => handleNavigation("/cars")}
        >
          {menuItems.cars}
        </Button>
      </motion.div>
    </div>
  );
};
