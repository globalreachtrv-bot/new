
import { ReactNode } from "react";
import { Palmtree, Building, Plane, MapPin, Compass } from "lucide-react";

// Define content types
interface MenuItem {
  name: string;
  path: string;
  icon: ReactNode;
}

interface MenuSections {
  middleEast: string;
  europe: string;
  islands: string;
  asia: string;
}

interface MenuItems {
  middleEast: MenuItem[];
  europe: MenuItem[];
  islands: MenuItem[];
  asia: MenuItem[];
}

interface LanguageContent {
  label: string;
  sections: MenuSections;
  items: MenuItems;
}

interface ToursContent {
  en: LanguageContent;
  ar: LanguageContent;
}

// Export the content
export const tourismPackagesContent: ToursContent = {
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
