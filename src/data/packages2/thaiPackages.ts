
import { PackageItem } from "./types";

// Thailand package 3 (new luxury package)
export const thailandPackage3: PackageItem = {
  id: 523,
  title: "باكج تايلاند 3",
  description: [
    "بوكيت - كوه ساموي - شيانغ ماي - بوكيت",
    "10 ليالي و11 يومًا",
    "شامل استقبال وتوديع",
    "فندق Amari Phuket",
    "فندق Banyan Tree Samui",
    "فندق Chiang Mai Marriott Hotel",
    "فندق Diamond Cliff Resort And Spa",
    "وجبة افطار لشخصين",
    "شامل الطيران الدخلي",
    "شامل الضريبة"
  ],
  price: "12,848 ريال",
  image: "/lovable-uploads/8cddc05c-6724-48fb-9b84-040a057897ba.png",
  destinations: ["بوكيت", "كوه ساموي", "شيانغ ماي"],
  duration: "11 يوم",
  highlights: [
    "فنادق فاخرة 5 نجوم",
    "رحلات بحرية",
    "طيران داخلي"
  ]
};

// Thailand package 2 (existing)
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

// Thailand package (existing)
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

// Export all Thailand packages together in order
export const thaiPackages = [
  thailandPackage3,  // New luxury package first
  thailandPackage2,  // Existing second package
  thailandPackage    // Existing first package
];
