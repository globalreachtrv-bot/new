
import { PackageItem } from "../types";

// حزمة جورجيا الأولى
export const georgiaPackage: PackageItem = {
  id: 301,
  title: "باقة جورجيا",
  description: [
    "8 أيام",
    "شامل استقبال وتوديع",
    "فندق 5 نجوم في تبليسي",
    "فندق 4 نجوم في باكورياني",
    "فندق 4 نجوم في باتومي",
    "وجبة فطور يومية",
    "جولات سياحية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "4,730 ريال",
  image: "/lovable-uploads/22ccb1fe-56e7-4207-8638-bfb0a6d7aff1.png",
  destinations: ["تبليسي", "باكورياني", "باتومي"],
  duration: "8 أيام",
  highlights: [
    "الينابيع الساخنة",
    "البحر الأسود",
    "جبال القوقاز", 
    "المدينة القديمة"
  ]
};

// حزمة جورجيا الثانية (الجديدة)
export const georgia2Package: PackageItem = {
  id: 530,
  title: "باكج جورجيا 2",
  description: [
    "تبليسي - باكورياني",
    "6 ايام",
    "شامل استقبال وتوديع",
    "فندق Gino Seaside Tbilisi Hotel",
    "فندق Komorebi Resort",
    "فندق Gino Seaside Tbilisi Hotel",
    "وجبة فطور يومية",
    "جولات سياحية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "3,550 ريال",
  image: "/lovable-uploads/9b9e34b8-e419-4cca-acf3-91cc73e1c998.png",
  destinations: ["تبليسي", "باكورياني"],
  duration: "6 أيام",
  highlights: [
    "استقبال وتوديع",
    "فنادق فاخرة",
    "وجبة فطور يومية",
    "جولات سياحية مع مرشد"
  ]
};

// تصدير كلا الباقتين
export { georgiaPackage, georgia2Package };

// تصدير الباقة الرئيسية للتوافق مع الكود القديم
export default georgiaPackage;
