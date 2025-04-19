
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const polandPackages: PackageItem[] = [
  {
    id: 1,
    title: "باكج بولندا",
    duration: "10 أيام",
    price: "6,800 ريال",
    image: "/lovable-uploads/2a6a13d0-f16b-4856-b00b-5b68a1c4bea8.png",
    destinations: ["كاركوف", "زوكوباني"],
    description: [
      "10 أيام",
      "سيارة",
      "فندق Metropolo By Golden Tulip",
      "فندق Osada Harenda اكواخ",
      "افطار لشخصين",
      "شامل الضريبة"
    ],
    highlights: ["اكواخ تقليدية", "مناظر طبيعية", "جبال الكاربات", "المدينة القديمة"]
  }
];
