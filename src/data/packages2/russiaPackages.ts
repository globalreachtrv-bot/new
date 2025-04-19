
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const russiaPackages: PackageItem[] = [
  {
    id: 1,
    title: "باكج روسيا",
    duration: "10 أيام",
    price: "8,600 ريال",
    image: "/lovable-uploads/fd08611a-184c-4c1c-8ceb-052d98ac1f0c.png",
    destinations: ["موسكو", "سانت بطرسبرغ"],
    description: [
      "10 أيام",
      "استقبال و توصيل",
      "فندق ميركيور أربات موسكفا موسكو",
      "Hotel Liga St. Petersburg",
      "افطار لشخصين",
      "تذاكر قطار ذهاب وعودة"
    ],
    highlights: ["كاتدرائية القديس إسحاق", "المدينة القديمة", "نهر نيفا", "الساحة الحمراء"]
  }
];
