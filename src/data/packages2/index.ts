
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

// Ensure that the caucasusPackages has all the data correctly loaded
console.log("Turkish packages loaded:", turkishPackages.length);
console.log("Balkan packages loaded:", balkanPackages.length);
console.log("Caucasus packages loaded:", caucasusPackages.length);
console.log("Asia packages loaded:", asiaPackages.length);
console.log("Europe packages loaded:", europePackages.length);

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

// Define the order of packages as requested by the user
export const packagesData: PackageItem[] = [
  // First row: Turkey packages
  turkishPackages[0], // باكج تركيا (إسطنبول - بورصة)
  turkishPackages[1], // باكج شمال تركيا
  europePackages[7], // باكج تركيا (اسطنبول)
  
  // Second row: Bosnia and Azerbaijan packages
  balkanPackages[0], // باكج البوسنة والهرسك
  caucasusPackages[0], // باكج أذربيجان الشاملة
  europePackages[9], // باكج اذربيجان (باكو)
  
  // Remaining packages (keep the same order)
  europePackages[0], // باكج قبرص
  europePackages[3], // باكج اسبانيا
  europePackages[4], // باكج إيطاليا
  europePackages[8], // باكج ايطاليا (ميلانو)
  balkanPackages[1], // باكج البانيا
  balkanPackages[2], // باكج صربيا
  asiaPackages[0], // باكج سريلانكا
  asiaPackages[1], // باكج الهند
  asiaPackages[2], // باكج قيرغيزستان
  asiaPackages[3], // باكج الفلبين
  asiaPackages[4], // باكج فيتنام
  asiaPackages[5], // باكج الصين
  asiaPackages[6], // باكج أوزبكستان
  asiaPackages[7], // باكج كوريا
  asiaPackages[8], // باكج اليابان
  ...ethiopiaPackages, // باكج اثيوبيا
  ...salalahPackages, // باكج صلالة
  ...ukrainePackages, // باكج اوكرنيا
];

// For backward compatibility, export packages as an alias
export const packages = packagesData;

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
  ukrainePackages
};
