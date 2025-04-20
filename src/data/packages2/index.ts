import { PackageItem } from "./types";
import { turkishPackages } from "./turkishPackages";
import { balkanPackages } from "./balkanPackages";
import { caucasusPackages } from "./caucasusPackages";
import { asiaPackages } from "./asiaPackages";
import { africaPackages } from "./africaPackages";
import { europePackages } from "./europePackages";
import { ethiopiaPackages } from "./ethiopiaPackages";
import { salalahPackages } from "./salalahPackages";
import { ukrainePackages } from "./ukrainePackages";
import { vietnamPackages } from "./vietnamPackages";
import { polandPackages } from "./polandPackages";
import { russiaPackages } from "./russiaPackages";
import { mauritiusPackages } from "./mauritiusPackages";
import { malaysiaPackages } from "./malaysiaPackages";
import { trabzonPackages } from "./trabzonPackages";

// Find the Cyprus package in europePackages and ensure the image path is correct
const updatedEuropePackages = europePackages.map(pkg => {
  if (pkg.title.includes("قبرص") || pkg.title.toLowerCase().includes("cyprus")) {
    return {
      ...pkg,
      image: "/lovable-uploads/4b562752-f179-435a-9bc8-7399a5adcc73.png"
    };
  }
  return pkg;
});

// Thailand packages
const thailandPackages: PackageItem[] = [
  {
    id: 1001,
    title: "باكج تايلاند (بانكوك - بوكيت)",
    description: [
      "10 ايام",
      "شامل استقبال وتوديع",
      "فندق أفاني سوكومفيت بانكوك",
      "منتجع ديوا بوكيت",
      "فندق دبل تري باي هيلتون",
      "وجبة افطار لشخصين",
      "شامل الطيران الداخلي",
      "شامل الضريبة"
    ],
    price: "7,216 ريال",
    image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png",
    destinations: ["بانكوك", "بوكيت"],
    duration: "10 أيام",
    highlights: ["استقبال وتوديع", "فنادق 5 نجوم", "افطار يومي", "مواصلات خاصة"]
  },
  {
    id: 1002,
    title: "باكج تايلاند 2 (بوكيت - كرابي - بانكوك)",
    description: [
      "10 ايام",
      "شامل استقبال وتوديع",
      "منتجع فيلا تانتاوان ريزورت آند سبا",
      "منتجع سنتارا جراند بيتش ريزورت وفيلات كرابي",
      "أفاني+ ريفرسايد بانكوك هوتيل",
      "وجبة افطار لشخصين",
      "شامل الطيران الداخلي",
      "شامل الضريبة"
    ],
    price: "10,862 ريال",
    image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png",
    destinations: ["بوكيت", "كرابي", "بانكوك"],
    duration: "10 أيام",
    highlights: ["استقبال وتوديع", "فنادق 4 نجوم", "افطار يومي", "مواصلات خاصة"]
  }
];

// Azerbaijan packages
const azerbaijanPackages: PackageItem[] = [
  {
    id: 3001,
    title: "باكج اذربيجان",
    duration: "8 أيام",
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
    price: "3,662 ريال"
  },
  {
    id: 3002,
    title: "باكج اذربيجان",
    duration: "6 أيام",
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
    price: "3,287 ريال"
  }
];

// Helper function to safely add packages (prevents undefined entries)
const safelyAddPackage = (pkg: PackageItem | undefined): PackageItem[] => {
  return pkg ? [pkg] : [];
};

// Make sure all package collections are properly imported and filtered
// Console log to debug
console.log("Package collections loaded:", {
  turkish: turkishPackages?.length,
  balkan: balkanPackages?.length,
  caucasus: caucasusPackages?.length,
  asia: asiaPackages?.length,
  thailand: thailandPackages?.length
});

// Create a full array of all available packages
const allPackages: PackageItem[] = [
  // Add Azerbaijan packages at the beginning
  ...azerbaijanPackages,
  
  // Thailand packages
  ...thailandPackages,
  
  // Turkey packages
  ...(Array.isArray(turkishPackages) ? turkishPackages : []),
  
  // Additional Turkish packages
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("تركيا (اسطنبول)"))),
  
  // Trabzon package
  ...(Array.isArray(trabzonPackages) ? trabzonPackages : []),
  
  // Azerbaijan package
  ...safelyAddPackage(caucasusPackages.find(pkg => pkg.title.includes("باكو"))),
  
  // Bosnia and Herzegovina package
  ...(Array.isArray(balkanPackages) ? balkanPackages : []),
  
  // Poland and Russia packages
  ...(Array.isArray(polandPackages) ? polandPackages : []),
  ...(Array.isArray(russiaPackages) ? russiaPackages : []),

  // Spain and Italy packages
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("إسبانيا") || pkg.title.includes("Spain"))),
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("إيطاليا") || pkg.title.includes("Italy"))),
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("ميلانو") || pkg.title.includes("Milan"))),
  
  // Malaysia package
  ...(Array.isArray(malaysiaPackages) ? malaysiaPackages : []),
  
  // Mauritius packages
  ...(Array.isArray(mauritiusPackages) ? mauritiusPackages : []),

  // Europe packages
  ...(Array.isArray(europePackages) ? europePackages : []),
  
  // Balkan packages
  ...(Array.isArray(balkanPackages) ? balkanPackages : []),
  
  // Asia packages
  ...(Array.isArray(asiaPackages) ? asiaPackages : []),
  
  // Other packages
  ...(Array.isArray(ethiopiaPackages) ? ethiopiaPackages : []),
  ...(Array.isArray(salalahPackages) ? salalahPackages : []),
  ...(Array.isArray(ukrainePackages) ? ukrainePackages : []),
  ...(Array.isArray(vietnamPackages) ? vietnamPackages : []),
];

// Filter out any undefined or invalid packages and assign unique IDs
export const packagesData: PackageItem[] = allPackages
  .filter(pkg => pkg && typeof pkg === 'object' && 'id' in pkg)
  .map((pkg, index) => {
    // If package has no ID or ID is null, assign a new one
    if (!pkg.id) {
      return {
        ...pkg,
        id: 2000 + index // Start from 2000 to avoid conflicts
      };
    }
    return pkg;
  });

// Filter out any remaining undefined or invalid packages
export const packages = packagesData.filter(pkg => pkg && typeof pkg === 'object' && 'id' in pkg);

// Export the PackageItem type
export type { PackageItem } from "./types";

// Export all individual package collections
export {
  turkishPackages,
  balkanPackages,
  caucasusPackages,
  asiaPackages,
  africaPackages,
  europePackages,
  ethiopiaPackages,
  salalahPackages,
  ukrainePackages,
  vietnamPackages,
  polandPackages,
  russiaPackages,
  mauritiusPackages,
  malaysiaPackages,
  trabzonPackages,
  thailandPackages
};
