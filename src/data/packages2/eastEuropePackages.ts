
import { PackageItem } from "./types";

// بطاقة باكج تركيا - طربزون الجديدة
export const trabzonTurkeyPackage: PackageItem = {
  id: 524,
  title: "باكج تركيا - طربزون",
  description: [
    "10 أيام",
    "سيارة",
    "فندق دبل تري من هيلتون",
    "افطار لشخصين",
    "شامل الضريبة"
  ],
  price: "6,400 ريال",
  image: "/lovable-uploads/c7741f00-4bec-47f6-9bf7-28b7c59a1e7b.png",
  destinations: ["طربزون"],
  duration: "10 أيام",
  highlights: [
    "سيارة خاصة",
    "إقامة في دبل تري هيلتون",
    "افطار يومي"
  ]
};

// بطاقة باكج بولندا الجديدة
export const polandPackage: PackageItem = {
  id: 525,
  title: "باكج بولندا",
  description: [
    "كاركوف - زوكوباني",
    "10 أيام",
    "سيارة",
    "فندق Metropolo By Golden Tulip",
    "فندق Osada Harenda اكواخ",
    "افطار لشخصين",
    "شامل الضريبة"
  ],
  price: "6,800 ريال",
  image: "/lovable-uploads/c78e91c0-d73e-450b-8e9e-607aea1ea03a.png",
  destinations: ["كاركوف", "زوكوباني"],
  duration: "10 أيام",
  highlights: [
    "سيارة خاصة",
    "إقامة في فندق ومتروبولوا وأكواخ هارندا",
    "افطار يومي"
  ]
};

// بطاقة باكج روسيا الجديدة
export const russianPackage: PackageItem = {
  id: 528,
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
  image: "/lovable-uploads/6cb6c882-d434-476e-8087-4d9aa0a36e9e.png",
  destinations: ["موسكو", "سانت بطرسبرغ"],
  duration: "10 أيام",
  highlights: [
    "استقبال و توصيل",
    "فنادق 5 نجوم",
    "افطار يومي",
    "تذاكر قطار"
  ]
};

export const eastEuropePackages = [
  trabzonTurkeyPackage,
  polandPackage,
  russianPackage
];

