
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const kyrgyzstanPackages: PackageItem[] = [
  createPackage(
    "باكج قيرغيزستان",
    [
      "7 أيام",
      "شاملة الاستقبال والتوصيل",
      "شاملة المواصلات",
      "فندق 4 نجوم",
      "شاملة فطور لشخصين",
      "جولات سياحية",
      "مرشد سياحي",
      "شاملة الضرائب"
    ],
    "5750 ريال",
    "/lovable-uploads/2c48eabd-2831-4bf5-9171-d0fa02ec5897.png",
    ["بيشكيك", "بورانا"],
    "7 أيام",
    ["بحيرة إيسيك كول", "وادي ألاتشا", "برج بورانا"]
  )
];

