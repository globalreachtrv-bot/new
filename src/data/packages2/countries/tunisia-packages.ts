
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const tunisiaPackages: PackageItem[] = [
  createPackage(
    "باكج تونس",
    [
      "7 أيام",
      "استقبال وتوديع",
      "فندق 4 نجوم",
      "شاملة المواصلات",
      "وجبة فطور لشخصين",
      "جولات سياحية",
      "مرشد سياحي",
      "شاملة الضرائب"
    ],
    "5,500 ريال",
    "/lovable-uploads/f7518ea1-53dd-4d9a-8892-e32c78c869b7.png",
    ["تونس العاصمة", "الحمامات", "سوسة"],
    "7 أيام",
    ["المدينة العتيقة", "قرطاج", "سيدي بو سعيد"]
  )
];
