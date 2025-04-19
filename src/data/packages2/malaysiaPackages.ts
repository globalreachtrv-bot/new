
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const malaysiaPackages: PackageItem[] = [
  {
    id: 1,
    title: "باكج ماليزيا",
    duration: "11 أيام",
    price: "10,580 ريال",
    image: "/lovable-uploads/fa4fd68a-a4f7-4328-ae9e-eb6c64a2aeea.png",
    destinations: ["سلانغور", "بينانغ", "كوالالمبور"],
    description: [
      "11 أيام",
      "شامل استقبال وتوديع",
      "فندق ومنتجع صنواي",
      "منتجع باركرويال بينانغ",
      "فندق W كوالالمبور",
      "وجبة فطور يومية",
      "شامل الطيران الدخلي",
      "شامل الاستقبال والتوصيل",
      "شامل الضريبة"
    ],
    highlights: ["برجا بتروناس", "حديقة صنواي لاجون", "شواطئ بينانغ", "مراكز التسوق"]
  }
];
