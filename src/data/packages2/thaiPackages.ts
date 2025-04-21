
import { PackageItem } from "./types";

// Thailand package card (Arabic details)
export const thailandPackage: PackageItem = {
  id: 521,
  title: "باكج تايلاند",
  description: [
    "بانكوك - بوكيت",
    "تفاصيل الباقة",
    "10 ايام",
    "شامل استقبال وتوديع",
    "فندق أفاني سوكومفيت بانكوك",
    "منتجع ديوا بوكيت",
    "فندق دبل تري باي هيلتون",
    "وجبة افطار لشخصين",
    "شامل الطيران الدخلي",
    "شامل الضريبة"
  ],
  price: "7,216 ريال",
  image: "/lovable-uploads/95282fd9-ee52-4b54-b0e2-45eff7686a0b.png",
  destinations: ["بانكوك", "بوكيت"],
  duration: "10 ايام",
  highlights: ["فنادق خمس نجوم", "افطار", "طيران داخلي", "استقبال وتوديع"]
};

// Thailand package 2 (new card)
export const thailandPackage2: PackageItem = {
  id: 522,
  title: "باكج تايلاند 2",
  description: [
    "بوكيت - كرابي - بانكوك",
    "تفاصيل الباقة",
    "10 ايام",
    "شامل استقبال وتوديع",
    "منتجع فيلا تانتاوان ريزورت آند سبا",
    "منتجع سنتارا جراند بيتش ريزورت وفيلات كرابي",
    "أفاني+ ريفرسايد بانكوك هوتيل",
    "وجبة افطار لشخصين",
    "شامل الطيران الدخلي",
    "شامل الضريبة"
  ],
  price: "10,862 ريال",
  image: "/lovable-uploads/5f861442-33c1-4c40-9cc3-7d18b08c6d97.png",
  destinations: ["بوكيت", "كرابي", "بانكوك"],
  duration: "10 ايام",
  highlights: ["منتجعات فاخرة", "افطار", "طيران داخلي", "استقبال وتوديع"]
};

export const thaiPackages = [
  thailandPackage2,
  thailandPackage
];
