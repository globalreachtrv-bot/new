
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const southAfricaPackages: PackageItem[] = [
  createPackage(
    "باكج جنوب افريقيا",
    [
      "10 أيام",
      "استقبال وتوديع",
      "فندق 5 نجوم",
      "شاملة المواصلات",
      "وجبة فطور لشخصين",
      "جولات سياحية",
      "مرشد سياحي",
      "شاملة الضرائب"
    ],
    "12,500 ريال",
    "/lovable-uploads/f7518ea1-53dd-4d9a-8892-e32c78c869b7.png",
    ["كيب تاون", "جوهانسبرغ", "صن سيتي"],
    "10 أيام",
    ["جبل الطاولة", "روبن آيلاند", "حديقة كروجر الوطنية"]
  )
];
