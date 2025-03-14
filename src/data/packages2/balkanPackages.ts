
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

export const balkanPackages: PackageItem[] = [
  createPackage(
    "باكج البوسنة والهرسك",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "6500 ريال",
    "/lovable-uploads/09479191-4839-4a69-851f-ef6751966525.png",
    ["سراييفو", "موستار"],
    "7 أيام",
    ["جسر موستار", "نفق سراييفو", "شلالات كرافيتسا"]
  ),
  createPackage(
    "باكج صربيا",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "5050 ريال",
    "/lovable-uploads/5997919d-999d-4999-b999-999999999999.png",
    ["بلغراد"],
    "7 أيام",
    ["قلعة بلغراد", "شارع كنياز ميهايلوفا", "كنيسة القديس سافا"]
  ),
  createPackage(
    "باكج البانيا",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "7459 ريال",
    "/lovable-uploads/albania.png",
    ["تيرانا"],
    "7 أيام",
    ["ساحة سكندربغ", "المتحف الوطني", "جبل دايتي"]
  )
];
