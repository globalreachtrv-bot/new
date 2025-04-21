
import { PackageItem } from "./types";

// Russia main package (10 أيام)
export const russiaPackage: PackageItem = {
  id: 529,
  title: "باكج روسيا",
  description: [
    "10 أيام",
    "استقبال و توصيل",
    "فندق ميركيور أربات موسكفا موسكو",
    "Hotel Liga St. Petersburg",
    "افطار لشخصين",
    "تذاكر قطار ذهاب وعودة"
  ],
  price: "8600 ريال",
  image: "/lovable-uploads/b07d5c72-fbc5-4a76-b1fb-a9953f883e3f.png",
  destinations: ["موسكو", "سانت بطرسبرغ"],
  duration: "10 أيام",
  highlights: [
    "فنادق 4 نجوم",
    "استقبال و توصيل",
    "افطار",
    "تذاكر قطار"
  ]
};

export const russiaPackages = [
  russiaPackage
];
