
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const mauritiusPackages: PackageItem[] = [
  {
    id: 1,
    title: "باكج موريشيوس",
    duration: "5 أيام",
    price: "6,544 ريال",
    image: "/lovable-uploads/3ac712f4-9c42-400f-a448-c058d1e13c2e.png",
    destinations: ["موريشيوس"],
    description: [
      "5 أيام",
      "شامل استقبال وتوديع",
      "فندق منتجع وسبا ويستين تورتل باي، موريشيوس",
      "شامل جميع الوجبات",
      "شامل الضريبة"
    ],
    highlights: ["شواطئ خلابة", "منتجع فاخر", "مناظر طبيعية", "رياضات مائية"]
  }
];
