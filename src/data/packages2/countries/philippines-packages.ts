
import { PackageItem } from "../types";
import { createPackage, resetIdCounter } from "../utils";

resetIdCounter();

export const philippinesPackages: PackageItem[] = [
  createPackage(
    "باكج الفلبين",
    [
      "12 أيام",
      "الاستقبال وتوصيل",
      "طيران دخلي",
      "فندق مانيلا مكاتي",
      "فندق سيبو",
      "فندق بوراكاي",
      "شامل الإفطار",
      "شامل الضريبة"
    ],
    "6210 ريال",
    "/lovable-uploads/0c864ec9-07ca-4cfc-b70e-ba20785a66a2.png",
    ["مانيلا", "سيبو", "بوراكاي"],
    "12 أيام",
    ["شواطئ بوراكاي", "مدينة مانيلا القديمة", "جزيرة سيبو"]
  )
];

