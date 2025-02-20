
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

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

  const handleNavigation = (path: string) => {
    navigate(path);
    onItemClick?.();
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      <Button
        variant="ghost"
        className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
        onClick={() => handleNavigation("/")}
      >
        {menuItems.home}
      </Button>
      <Button
        variant="ghost"
        className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
        onClick={() => handleNavigation("/hotels")}
      >
        {menuItems.hotels}
      </Button>
      <Button
        variant="ghost"
        className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
        onClick={() => handleNavigation("/flights")}
      >
        {menuItems.flights}
      </Button>
      <Button
        variant="ghost"
        className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
        onClick={() => handleNavigation("/visas")}
      >
        {menuItems.visas}
      </Button>
      <Button
        variant="ghost"
        className="font-tajawal text-gray-700 hover:text-[#33C3F0]"
        onClick={() => handleNavigation("/cars")}
      >
        {menuItems.cars}
      </Button>
    </div>
  );
};
