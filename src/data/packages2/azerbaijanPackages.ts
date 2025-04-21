
import { PackageItem } from "./types";

// بطاقة باكج اذربيجان الجديدة
export const azerbaijanPackage: PackageItem = {
  id: 526,
  title: "باكج اذربيجان",
  description: [
    "تفاصيل الباقة",
    "8 أيام",
    "شامل استقبال وتوديع",
    "فندق بوليفارد ماريوت باكو",
    "فندق قافغاز ريفرسايد جابالا",
    "وجبة فطور يومية",
    "جولات سياحية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "3,862 ريال",
  image: "/lovable-uploads/f6e09b3a-f191-44ad-b3a0-1ad7df952e2e.png",
  destinations: ["باكو", "جابالا"],
  duration: "8 أيام",
  highlights: [
    "فنادق مميزة",
    "جولات سياحية يومية",
    "مرشد سياحي",
    "شامل استقبال وتوديع"
  ]
};

// بطاقة باكج اذربيجان (6 أيام) الجديدة
export const azerbaijanPackageShort: PackageItem = {
  id: 527,
  title: "باكج اذربيجان",
  description: [
    "تفاصيل الباقة",
    "6 أيام",
    "شامل استقبال وتوديع",
    "فندق بوليفارد ماريوت باكو",
    "فندق قافغاز ريفرسايد جابالا",
    "وجبة فطور يومية",
    "جولات سياحية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "3,287 ريال",
  image: "/lovable-uploads/2eaea91a-53bb-470e-81cd-7fdf1d352304.png",
  destinations: ["باكو", "جابالا"],
  duration: "6 أيام",
  highlights: [
    "فنادق مميزة",
    "جولات سياحية يومية",
    "مرشد سياحي",
    "شامل استقبال وتوديع"
  ]
};

export const azerbaijanPackages = [
  azerbaijanPackageShort,
  azerbaijanPackage
];
