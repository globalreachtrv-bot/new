
export interface MenuItems {
  home: string;
  hotels: string;
  flights: string;
  visas: string;
  cars: string;
  call?: string;
}

export interface NavigationMenuProps {
  menuItems: MenuItems;
  onItemClick?: () => void;
}
