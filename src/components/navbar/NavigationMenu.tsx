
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

  const menuButtonStyle = "font-tajawal text-base font-medium tracking-wide px-4 py-2 text-gray-700 hover:text-[#33C3F0] transition-colors duration-200";

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-6">
      <Button
        variant="ghost"
        className={menuButtonStyle}
        onClick={() => handleNavigation("/")}
      >
        {menuItems.home}
      </Button>
      <Button
        variant="ghost"
        className={menuButtonStyle}
        onClick={() => handleNavigation("/hotels")}
      >
        {menuItems.hotels}
      </Button>
      <Button
        variant="ghost"
        className={menuButtonStyle}
        onClick={() => handleNavigation("/flights")}
      >
        {menuItems.flights}
      </Button>
      <Button
        variant="ghost"
        className={menuButtonStyle}
        onClick={() => handleNavigation("/visas")}
      >
        {menuItems.visas}
      </Button>
      <Button
        variant="ghost"
        className={menuButtonStyle}
        onClick={() => handleNavigation("/cars")}
      >
        {menuItems.cars}
      </Button>
    </div>
  );
};
