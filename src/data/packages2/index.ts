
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
  ...thaiPackages, // Thailand packages first as requested
  ...malaysiaPackages, // Malaysia packages second
  turkishPackages[0], // Istanbul-Bursa package
  turkishPackages[1], // North Turkey package
  europePackages[7], // Istanbul package
  caucasusPackages[0], // Azerbaijan package (Baku)
  azerbaijanPackages[0], // Azerbaijan package
  europePackages[9], // Another Azerbaijan package
  balkanPackages[0], // First Bosnia package
  balkanPackages[1], // Second Bosnia package
  balkanPackages[2], // Albania package
  asiaPackages[0], // Singapore package
  asiaPackages[2], // Philippines package
  asiaPackages[1], // China package
  africaPackages[0], // Morocco package
  africaPackages[1], // Tunisia package
  africaPackages[2], // Algeria package
  africaPackages[4], // South Africa package
  europePackages[6], // Tanzania Safari package
  europePackages[7], // Kenya Safari package
  // Keep remaining packages
  ...eastEuropePackages.filter((_, i) => i !== 0), // Avoid duplicating Trabzon
  ...azerbaijanPackages.slice(1), // Avoid duplicating first Azerbaijan package
  ...balkanPackages.slice(3), // Include remaining Balkan packages
  ...caucasusPackages.slice(1), // Include remaining Caucasus packages
  ...asiaPackages.slice(3), // Include remaining Asia packages
  ...africaPackages.slice(5), // Include remaining Africa packages
  ...europePackages.filter((_, i) => ![0,6,7,9].includes(i)), // Avoid duplicating packages
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages,
  ...englandScotlandPackages,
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
