
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const greecePackages: PackageItem[] = [
  createPackage(
    "باكج اليونان",
    [
      "8 أيام",
      "استقبال وتوديع",
      "فندق 5 نجوم",
      "شاملة المواصلات",
      "وجبة فطور لشخصين",
      "جولات سياحية",
      "مرشد سياحي",
      "شاملة الضرائب"
    ],
    "8,900 ريال",
    "/lovable-uploads/f7518ea1-53dd-4d9a-8892-e32c78c869b7.png",
    ["أثينا", "سانتوريني", "ميكونوس"],
    "8 أيام",
    ["الأكروبوليس", "جزر سانتوريني", "المدينة القديمة"]
  )
];
