
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, Package, MapPin, Palmtree, Plane, Building, Compass } from "lucide-react";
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

  // Tourism packages dropdown content organized by regions
  const toursDropdownContent = {
    en: {
      label: "Tourism Packages",
      sections: {
        middleEast: "Middle East",
        europe: "Europe",
        islands: "Islands",
        asia: "Asia"
      },
      items: {
        middleEast: [
          { name: "Egypt Offers", path: "/cairo-hotels", icon: <MapPin className="w-4 h-4 text-[#33C3F0]" /> }
        ],
        europe: [
          { name: "Paris Offers", path: "/paris-offer", icon: <Building className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Moscow Offers", path: "/moscow-offers", icon: <Building className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "London Offers", path: "/london-tour", icon: <Building className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Switzerland Package", path: "/switzerland-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Austria Package", path: "/austria-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Italy Package", path: "/italy-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Russia Package", path: "/russia-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Spain Package", path: "/spain-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Poland Package", path: "/poland-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Czech Republic Package", path: "/czech-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Netherlands Package", path: "/netherlands-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> }
        ],
        islands: [
          { name: "Maldives Offers", path: "/maldives-offer", icon: <Palmtree className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Bali Offers", path: "/bali-magic", icon: <Palmtree className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Mauritius Offers", path: "/mauritius-magic", icon: <Palmtree className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Seychelles Offers", path: "/seychelles-magic", icon: <Palmtree className="w-4 h-4 text-[#33C3F0]" /> }
        ],
        asia: [
          { name: "Indonesia Offers", path: "/indonesia-packages", icon: <Plane className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Thailand Offers", path: "/thailand-packages", icon: <Plane className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Malaysia Offers", path: "/malaysia-packages", icon: <Plane className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "Singapore Offers", path: "/singapore-packages", icon: <Plane className="w-4 h-4 text-[#33C3F0]" /> }
        ]
      }
    },
    ar: {
      label: "الباقات السياحية",
      sections: {
        middleEast: "الشرق الأوسط",
        europe: "أوروبا",
        islands: "الجزر",
        asia: "آسيا"
      },
      items: {
        middleEast: [
          { name: "عروض مصر", path: "/cairo-hotels", icon: <MapPin className="w-4 h-4 text-[#33C3F0]" /> }
        ],
        europe: [
          { name: "عروض باريس", path: "/paris-offer", icon: <Building className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "عروض موسكو", path: "/moscow-offers", icon: <Building className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "عروض لندن", path: "/london-tour", icon: <Building className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "باقة سويسرا", path: "/switzerland-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "باقة النمسا", path: "/austria-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "باقة إيطاليا", path: "/italy-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "باقة روسيا", path: "/russia-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "باقة إسبانيا", path: "/spain-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "باقة بولندا", path: "/poland-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "باقة جمهورية التشيك", path: "/czech-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "باقة هولندا", path: "/netherlands-tour", icon: <Compass className="w-4 h-4 text-[#33C3F0]" /> }
        ],
        islands: [
          { name: "عروض المالديف", path: "/maldives-offer", icon: <Palmtree className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "عروض بالي", path: "/bali-magic", icon: <Palmtree className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "عروض موريشيوس", path: "/mauritius-magic", icon: <Palmtree className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "عروض سيشل", path: "/seychelles-magic", icon: <Palmtree className="w-4 h-4 text-[#33C3F0]" /> }
        ],
        asia: [
          { name: "عروض إندونيسيا", path: "/indonesia-packages", icon: <Plane className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "عروض تايلاند", path: "/thailand-packages", icon: <Plane className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "عروض ماليزيا", path: "/malaysia-packages", icon: <Plane className="w-4 h-4 text-[#33C3F0]" /> },
          { name: "عروض سنغافورة", path: "/singapore-packages", icon: <Plane className="w-4 h-4 text-[#33C3F0]" /> }
        ]
      }
    }
  };

  const dropdownTextContent = isEnglish ? toursDropdownContent.en : toursDropdownContent.ar;

  // Replace the existing offers and packages dropdowns with a single comprehensive tourism packages dropdown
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
          open={openDropdown === 'tourism'}
          onOpenChange={(open) => setOpenDropdown(open ? 'tourism' : null)}
        >
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="font-tajawal text-black hover:text-[#33C3F0] hover:bg-white/10 w-full md:w-auto justify-start md:justify-center text-lg"
            >
              {dropdownTextContent.label} <ChevronDown className="w-4 h-4 ms-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            className="w-64 bg-white/95 backdrop-blur-sm border border-gray-200 shadow-lg rounded-xl p-2 z-50 max-h-[80vh] overflow-auto"
            align={isEnglish ? "start" : "end"}
            side="bottom"
          >
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <Palmtree className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.sections.islands}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.items.islands.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.name}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            
            <DropdownMenuSeparator className="my-1" />
            
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <Building className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.sections.europe}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.items.europe.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.name}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            
            <DropdownMenuSeparator className="my-1" />
            
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <Plane className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.sections.asia}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.items.asia.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.name}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            
            <DropdownMenuSeparator className="my-1" />
            
            <DropdownMenuLabel className="font-tajawal font-bold flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#33C3F0]" /> 
              {dropdownTextContent.sections.middleEast}
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {dropdownTextContent.items.middleEast.map((item) => (
                <DropdownMenuItem 
                  key={item.path}
                  className="font-tajawal cursor-pointer hover:bg-gray-100 hover:text-[#33C3F0] transition-colors rounded-lg"
                  onClick={() => handleNavigation(item.path)}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    {item.name}
                  </span>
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
