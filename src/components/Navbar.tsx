
import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { LanguageContext } from "../App";
import { Button } from "./ui/button";
import { GlobeIcon } from "lucide-react";

export function Navbar() {
  const { isEnglish, setIsEnglish } = React.useContext(LanguageContext);
  const navigate = useNavigate();

  const handleServicesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/visas');
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b">
      <div className="container flex justify-between items-center h-16">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link to="/">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  {isEnglish ? "Home" : "الرئيسية"}
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger onClick={handleServicesClick}>
                {isEnglish ? "Our Services" : "خدماتنا"}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-6 w-[400px]">
                  <ListItem
                    onClick={() => navigate('/visas')}
                    title={isEnglish ? "Visa Services" : "خدمات التأشيرات"}
                    href="/visas"
                  >
                    {isEnglish
                      ? "Easy and fast visa processing for your travels"
                      : "معالجة سريعة وسهلة للتأشيرات لرحلاتك"}
                  </ListItem>
                  <ListItem
                    onClick={() => navigate('/flights')}
                    title={isEnglish ? "Flight Booking" : "حجز الطيران"}
                    href="/flights"
                  >
                    {isEnglish
                      ? "Book your flights with the best prices"
                      : "احجز رحلاتك بأفضل الأسعار"}
                  </ListItem>
                  <ListItem
                    onClick={() => navigate('/hotels')}
                    title={isEnglish ? "Hotel Booking" : "حجز الفنادق"}
                    href="/hotels"
                  >
                    {isEnglish
                      ? "Find and book the perfect accommodation"
                      : "ابحث واحجز الإقامة المثالية"}
                  </ListItem>
                  <ListItem
                    onClick={() => navigate('/cars')}
                    title={isEnglish ? "Car Rental" : "تأجير السيارات"}
                    href="/cars"
                  >
                    {isEnglish
                      ? "Rent a car for your journey"
                      : "استأجر سيارة لرحلتك"}
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link to="/contact">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  {isEnglish ? "Contact Us" : "اتصل بنا"}
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsEnglish(!isEnglish)}
        >
          <GlobeIcon className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
