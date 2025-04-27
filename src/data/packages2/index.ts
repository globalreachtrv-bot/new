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
import { thaiPackages } from "./thaiPackages";
import { malaysiaPackages } from "./malaysiaPackages";
import { eastEuropePackages } from "./eastEuropePackages";
import { azerbaijanPackages } from "./azerbaijanPackages";
import { englandScotlandPackages } from "./packages/england-scotland";

// ترتيب خاص حسب طلبك لصفحة الباقات
export const packagesData: PackageItem[] = [
  ...thaiPackages, // Thailand packages first
  eastEuropePackages[0], // Trabzon package
  turkishPackages[0], // Istanbul-Bursa package
  turkishPackages[1], // North Turkey package
  europePackages[7], // Istanbul package
  caucasusPackages[0], // Azerbaijan package
  azerbaijanPackages[0], // Another Azerbaijan package
  europePackages[9], // Baku package
  balkanPackages[0], // First Bosnia package
  balkanPackages[1], // Second Bosnia package (just added)
  ...malaysiaPackages,
  ...eastEuropePackages.filter((_, i) => i !== 0), // تجنب تكرار طربزون
  ...azerbaijanPackages.slice(1), // تجنب تكرار باكج اذربيجان الأول
  // ...turkishPackages, // تم اختيار ما نحتاجه أعلاه
  ...balkanPackages.slice(2), // Include remaining Balkan packages
  ...caucasusPackages,
  ...asiaPackages,
  ...africaPackages.filter((_, i) => i !== 3), // تجنب تكرار اليونان
  ...europePackages.filter((_, i) => ![0,7,9].includes(i)), // تجنب تكرار قبرص واسطنبول واذربيجان (باكو)
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages,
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
  ukrainePackages,
  thaiPackages,
  malaysiaPackages,
  eastEuropePackages,
  azerbaijanPackages,
  englandScotlandPackages
};
