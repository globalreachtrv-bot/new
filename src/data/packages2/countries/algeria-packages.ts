
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const algeriaPackages: PackageItem[] = [
  createPackage(
    "باكج الجزائر",
    [
      "8 أيام",
      "استقبال وتوديع",
      "فندق 4 نجوم",
      "شاملة المواصلات",
      "وجبة فطور لشخصين",
      "جولات سياحية",
      "مرشد سياحي",
      "شاملة الضرائب"
    ],
    "6,200 ريال",
    "/lovable-uploads/f7518ea1-53dd-4d9a-8892-e32c78c869b7.png",
    ["الجزائر العاصمة", "وهران", "قسنطينة"],
    "8 أيام",
    ["القصبة", "جامع الجزائر الكبير", "حديقة التجارب"]
  )
];
