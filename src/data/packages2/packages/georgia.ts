
import { PackageItem } from "../types";

// حزمة جورجيا الأولى
export const georgiaPackage: PackageItem = {
  id: 301,
  title: "باكج جورجيا 1",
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

// حزمة جورجيا الثانية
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

// حزمة جورجيا الثالثة (الجديدة)
export const georgia3Package: PackageItem = {
  id: 531,
  title: "باكج جورجيا 3",
  description: [
    "تبليسي - باكورياني - باتومي - تبليسي",
    "10 ايام",
    "شامل استقبال وتوديع",
    "فندق Gino Seaside Tbilisi Hotel",
    "فندق Komorebi Resort",
    "فندق Steps Hotel",
    "فندق Gino Seaside Tbilisi Hotel",
    "وجبة فطور يومية",
    "جولات سياحية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "5,625 ريال",
  image: "/lovable-uploads/1d41292a-3bdf-43dd-9b2b-720593c3d19c.png",
  destinations: ["تبليسي", "باكورياني", "باتومي"],
  duration: "10 أيام",
  highlights: [
    "استقبال وتوديع",
    "فنادق فاخرة",
    "وجبة فطور يومية",
    "جولات سياحية مع مرشد"
  ]
};

// تصدير الباقة الرئيسية للتوافق مع الكود القديم
export default georgiaPackage;
