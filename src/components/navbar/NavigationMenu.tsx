
import { useState, useContext } from "react";
import { LanguageContext } from "../../App";
import { TourismPackagesDropdown } from "./menu/TourismPackagesDropdown";
import { NavMenuItem } from "./menu/NavMenuItem";
import { NavigationMenuProps } from "./menu/types";

export const NavigationMenu = ({ menuItems, onItemClick }: NavigationMenuProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      <NavMenuItem 
        label={menuItems.home} 
        path="/" 
        onItemClick={onItemClick} 
      />
      
      <TourismPackagesDropdown 
        onItemClick={onItemClick}
        open={openDropdown === 'tourism'}
        onOpenChange={(open) => setOpenDropdown(open ? 'tourism' : null)}
      />

      <NavMenuItem 
        label={menuItems.flights} 
        path="/cruise" 
        onItemClick={onItemClick} 
      />
      
      <NavMenuItem 
        label={menuItems.visas} 
        path="/visas" 
        onItemClick={onItemClick} 
      />
      
      <NavMenuItem 
        label={menuItems.cars} 
        path="/cars" 
        onItemClick={onItemClick} 
      />
    </div>
  );
};
