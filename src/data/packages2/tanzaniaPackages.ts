
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const tanzaniaPackages: PackageItem[] = [
  createPackage(
    "باكج تنزانيا سفاري",
    [
      "6 ايام",
      "شامل استقبال وتوديع",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سفاري",
      "مرشد سياحي",
      "شامل الضريبة"
    ],
    "4600 ريال",
    "/lovable-uploads/4e920093-a8c9-4bf7-8aac-fb08766a8cb3.png",
    ["تنزانيا", "سفاري"],
    "6 أيام / 5 ليالي",
    ["سفاري", "سيرينجيتي", "بحيرة مانيارا", "حديقة تارانجيري"]
  )
];
