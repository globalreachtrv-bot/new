
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const centralAsiaPackages: PackageItem[] = [
  createPackage(
    "باكج أوزبكستان",
    [
      "١٠ أيام",
      "الاستقبال والترحيب",
      "سيارة خاصة مع سائق",
      "جولات سياحية يومية",
      "تذاكر القطار",
      "فندق طشقند",
      "فندق بخارى",
      "فندق سمرقند",
      "شامل الإفطار",
      "شامل الضريبة"
    ],
    "5307 ريال",
    "/lovable-uploads/84c21075-b0bc-412b-bc58-0cf3d29d285e.png",
    ["طشقند", "بخارى", "سمرقند"],
    "١٠ أيام",
    ["المدينة القديمة", "مجمع بوي كالان", "ميدان ريجيستان"]
  )
];

