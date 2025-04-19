
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const trabzonPackages: PackageItem[] = [
  {
    id: 1,
    title: "باكج طربزون",
    duration: "10 أيام",
    price: "6,400 ريال",
    image: "/lovable-uploads/30d05d37-dbb6-4538-8de8-94b5f0bd9663.png",
    destinations: ["طرابزون"],
    description: [
      "10 أيام",
      "سيارة",
      "فندق دبل تري من هيلتون",
      "افطار لشخصين",
      "شامل الضريبة"
    ],
    highlights: ["المناظر الطبيعية", "البحر الأسود", "المدينة القديمة", "المرتفعات الخضراء"]
  }
];
