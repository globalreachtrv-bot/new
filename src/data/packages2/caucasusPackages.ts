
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

export const caucasusPackages: PackageItem[] = [
  createPackage(
    "باكج أذربيجان",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "5600 ريال",
    "/lovable-uploads/b646819f-4694-49ca-b945-35a055ed993a.png",
    ["باكو"],
    "7 أيام",
    ["مدينة باكو القديمة", "أبراج اللهب", "مركز حيدر علييف"]
  ),
  createPackage(
    "باكج جورجيا الشاملة",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "5800 ريال",
    "/lovable-uploads/99598997-4a93-494d-b949-94293a955999.png",
    ["تبليسي", "باتومي"],
    "7 أيام",
    ["مدينة تبليسي القديمة", "قلعة ناريكالا", "حديقة باتومي النباتية"]
  ),
  createPackage(
    "باكج جورجيا القصيرة",
    [
      "4 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "3500 ريال",
    "/lovable-uploads/99598997-4a93-494d-b949-94293a955999.png",
    ["تبليسي"],
    "4 أيام",
    ["مدينة تبليسي القديمة", "قلعة ناريكالا", "جسر السلام"]
  ),
  createPackage(
    "باكج أرمينيا",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "6000 ريال",
    "/lovable-uploads/399a895a-89a9-480f-a995-55039150471f.png",
    ["يريفان"],
    "7 أيام",
    ["معبد غارني", "دير غيغارد", "ساحة الجمهورية"]
  )
];
