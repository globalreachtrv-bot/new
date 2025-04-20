
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

// Reset ID counter for packages
resetIdCounter();

export const sriLankaPackages: PackageItem[] = [
  createPackage(
    "باكج سريلانكا",
    [
      "7 أيام",
      "شاملة الاستقبال والتوصيل",
      "شاملة المواصلات",
      "فندق 5 نجوم",
      "شاملة فطور لشخصين",
      "جولات سياحية",
      "مرشد سياحي",
      "شاملة الضرائب"
    ],
    "5900 ريال",
    "/lovable-uploads/6bcdf3a6-9669-4d10-9266-84815503c88f.png",
    ["كولومبو", "كاندي", "نواراليا"],
    "7 أيام",
    ["معبد سري دالادا ماليغاوا", "حديقة حيوان دهيوالا", "جبل لافينيا"]
  )
];

