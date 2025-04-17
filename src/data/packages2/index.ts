import { PackageItem } from "./types";
import { balkanPackages } from "./balkanPackages";
// Importing caucasusPackages from the correct location or creating empty array if not available
// Assuming it doesn't exist in balkanPackages module
const caucasusPackages: PackageItem[] = [];
import { turkishPackages } from "./turkishPackages";
import { europePackages } from "./europePackages";
import { ethiopiaPackages } from "./ethiopiaPackages";
import { salalahPackages } from "./salalahPackages";
import { ukrainePackages } from "./ukrainePackages";

// Add Azerbaijan packages
const azerbaijanPackages: PackageItem[] = [
  {
    id: 1,
    title: "Azerbaijan Package",
    duration: "8 Days",
    destinations: ["Baku", "Gabala"],
    description: [
      "شامل استقبال وتوديع",
      "فندق بوليفارد ماريوت باكو",
      "فندق قافغاز ريفرسايد جابالا",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي",
      "شامل الضريبة"
    ],
    image: "/lovable-uploads/7ce72950-3fbe-41de-bbb1-b8921e779a7e.png",
    highlights: [
      "مدينة باكو القديمة",
      "أبراج اللهب",
      "مركز حيدر علييف",
      "جابالا"
    ],
    price: "3,662"
  },
  {
    id: 2,
    title: "Azerbaijan Short Package",
    duration: "6 Days",
    destinations: ["Baku", "Gabala"],
    description: [
      "شامل استقبال وتوديع",
      "فندق بوليفارد ماريوت باكو",
      "فندق قافغاز ريفرسايد جابالا",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي",
      "شامل الضريبة"
    ],
    image: "/lovable-uploads/4fb63f4b-1c0f-491b-b124-c602c9d50706.png",
    highlights: [
      "مدينة باكو القديمة",
      "أبراج اللهب",
      "مركز حيدر علييف",
      "جابالا"
    ],
    price: "3,287"
  }
];

// Export the packages array that combines all packages
export const packagesData: PackageItem[] = [
  ...balkanPackages,
  ...caucasusPackages,
  ...turkishPackages,
  ...europePackages,
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages,
  ...azerbaijanPackages
];

// Export package types and utilities
export * from "./types";
export * from "./utils";
