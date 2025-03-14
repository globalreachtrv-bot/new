
import { PackageItem } from "./types";

// Helper to generate IDs
let nextId = 1;
const getId = () => nextId++;

const createPackage = (
  title: string,
  description: string[],
  price: string,
  image: string,
  destinations: string[],
  duration: string,
  highlights: string[]
): PackageItem => ({
  id: getId(),
  title,
  description,
  price,
  image,
  destinations,
  duration,
  highlights
});

// Reset ID counter for packages
nextId = 1;

export const africaPackages: PackageItem[] = [
  createPackage(
    "باكج تونس",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "7600 ريال",
    "/lovable-uploads/tunisia.png",
    ["تونس"],
    "7 أيام",
    ["مدينة تونس القديمة", "قرطاج", "سيدي بوسعيد"]
  ),
  createPackage(
    "باكج المغرب",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "8900 ريال",
    "/lovable-uploads/morocco.png",
    ["مراكش"],
    "7 أيام",
    ["ساحة جامع الفنا", "حدائق ماجوريل", "قصر الباهية"]
  ),
  createPackage(
    "باكج الجزائر",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "6800 ريال",
    "/lovable-uploads/algeria.png",
    ["الجزائر"],
    "7 أيام",
    ["مدينة الجزائر القديمة", "مقام الشهيد", "حديقة التجارب"]
  ),
  createPackage(
    "باكج اليونان",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "8753 ريال",
    "/lovable-uploads/greece.png",
    ["أثينا"],
    "7 أيام",
    ["الأكروبوليس", "المتحف الأثري الوطني", "حي بلاكا"]
  )
];
