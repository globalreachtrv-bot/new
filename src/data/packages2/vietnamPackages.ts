
import { PackageItem } from "./types";

// باكج فيتنام 2 (7 أيام) - جديد
export const vietnamPackage2: PackageItem = {
  id: 530,
  title: "باكج فيتنام 2",
  description: [
    "هانوي – خليج هالونغ – سابا – نينه بينه – هانوي",
    "7 أيام",
    "استقبال وتوديع",
    "فندق 4 نجوم",
    "وجبة إفطار لشخصين",
    "جولات سياحية يومية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "5,600 ريال",
  image: "/lovable-uploads/b07d5c72-fbc5-4a76-b1fb-a9953f883e3f.png",
  destinations: ["هانوي", "خليج هالونغ", "سابا", "نينه بينه"],
  duration: "7 أيام",
  highlights: [
    "جولات سياحية",
    "فنادق 4 نجوم",
    "خليج هالونغ",
    "استقبال وتوديع"
  ]
};

export const vietnamPackages = [
  vietnamPackage2
];
