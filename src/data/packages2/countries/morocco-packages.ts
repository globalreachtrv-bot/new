
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const moroccoPackages: PackageItem[] = [
  createPackage(
    "باكج المغرب",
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
    "6,900 ريال",
    "/lovable-uploads/f7518ea1-53dd-4d9a-8892-e32c78c869b7.png",
    ["الدار البيضاء", "مراكش", "فاس"],
    "8 أيام",
    ["المدينة القديمة", "الأسواق التقليدية", "القصور التاريخية"]
  )
];
