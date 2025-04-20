
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const indiaPackages: PackageItem[] = [
  createPackage(
    "باكج الهند",
    [
      "11 أيام",
      "استقبال وتوديع",
      "شاملة المواصلات",
      "فندق ٤ نجوم",
      "شاملة فطور لشخصين",
      "جولات سياحية",
      "مرشد سياحي",
      "شاملة الضرائب"
    ],
    "6760 ريال",
    "/lovable-uploads/7627c7ee-ff31-4cc7-aa00-f57c739a7f0c.png",
    ["كوتشين", "مونار", "كوماراكوم", "شيآن"],
    "11 أيام",
    ["مزارع الشاي", "الشواطئ الاستوائية", "الغابات المطيرة", "القوارب المنزلية"]
  )
];

