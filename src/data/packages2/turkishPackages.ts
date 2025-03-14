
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

export const turkishPackages: PackageItem[] = [
  createPackage(
    "باكج تركيا (طرابزون)",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "7300 ريال",
    "/lovable-uploads/6f649599-a951-4a9d-842d-939a969c9531.png",
    ["طرابزون"],
    "7 أيام",
    ["دير سوميلا", "بحيرة أوزنجول", "مرتفعات حيدر نبي"]
  ),
  createPackage(
    "باكج تركيا (إسطنبول - بورصة)",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 5 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "8800 ريال",
    "/lovable-uploads/696859a5-0953-4999-8969-7999949a961f.png",
    ["إسطنبول", "بورصة"],
    "7 أيام",
    ["آيا صوفيا", "السوق المسقوف", "جبل أولوداغ"]
  )
];
