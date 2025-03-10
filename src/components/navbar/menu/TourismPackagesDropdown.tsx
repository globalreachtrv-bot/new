
import { useNavigate } from "react-router-dom";
import { ChevronDown, MapPin, Building, Palmtree, Plane, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useContext } from "react";
import { LanguageContext } from "../../../App";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuGroup, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { tourismPackagesContent } from "./tourismPackagesContent";

interface TourismPackagesDropdownProps {
  onItemClick?: () => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const TourismPackagesDropdown = ({ 
  onItemClick, 
  open, 
  onOpenChange 
}: TourismPackagesDropdownProps) => {
  const navigate = useNavigate();
  const { isEnglish } = useContext(LanguageContext);

  const handleNavigation = (path: string) => {
    navigate(path);
    onItemClick?.();
  };

  const dropdownTextContent = isEnglish 
    ? tourismPackagesContent.en 
    : tourismPackagesContent.ar;

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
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
  );
};
