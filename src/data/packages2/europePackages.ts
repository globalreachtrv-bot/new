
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

export const europePackages: PackageItem[] = [
  createPackage(
    "باكج البرتغال",
    [
      "لشبونة-بورتو-أفيرو-سينترا",
      "7 أيام",
      "سياره",
      "فندق لشبونة",
      "فندق بورتو",
      "فندق افيرو",
      "فندق سينترا",
      "شامل الإفطار لشخصين"
    ],
    "8960 ريال",
    "/lovable-uploads/e9ccc57e-8c39-4831-be82-dbe408f5d4d9.png",
    ["لشبونة", "بورتو", "أفيرو", "سينترا"],
    "7 أيام",
    ["قصر بينا", "برج بيليم", "جسر لويس الأول", "نهر دورو", "حي ألفاما"]
  )
];
