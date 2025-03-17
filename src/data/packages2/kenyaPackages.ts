
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const kenyaPackages: PackageItem[] = [
  createPackage(
    "باكج كينيا سافاري",
    [
      "6 ايام",
      "شامل استقبال وتوديع",
      "فندق 4 نجوم",
      "مخيم 4 نحوم",
      "وجبة فطور يومية",
      "جولات سفاري",
      "مرشد سياحي",
      "شخص الوحد",
      "شامل الضريبة"
    ],
    "4600 ريال",
    "/lovable-uploads/2644c3e0-1a2d-48cf-bc21-3c76d6bd26ad.png",
    ["كينيا", "نيروبي", "ماساي مارا", "بحيرة ناكورو", "أمبوسيلي"],
    "6 أيام / 5 ليالي",
    ["سفاري", "نيروبي", "ماساي مارا", "بحيرة ناكورو", "أمبوسيلي"]
  )
];
