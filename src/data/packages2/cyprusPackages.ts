
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const cyprusPackages: PackageItem[] = [
  createPackage(
    "باكج قبرص",
    [
      "5 ايام",
      "شامل استقبال وتوديع",
      "فندق 5 نجوم",
      "جميع الوجبات طوال الرحلة",
      "لشخصين",
    ],
    "4800 ريال",
    "/lovable-uploads/5566f456-32b6-4aa7-bb3e-51b0717d4c6f.png",
    ["ليماسول", "قبرص"],
    "5 أيام",
    ["شواطئ ليماسول", "المدينة القديمة", "قلعة ليماسول", "مارينا ليماسول"]
  )
];
