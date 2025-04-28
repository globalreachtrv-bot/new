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
import { georgiaPackage } from "./packages/georgia";

// ترتيب خاص حسب طلبك لصفحة الباقات
export const packagesData: PackageItem[] = [
  ...thaiPackages,
  ...malaysiaPackages,
  turkishPackages[0],
  turkishPackages[1],
  europePackages[7],
  caucasusPackages[0],
  azerbaijanPackages[0],
  europePackages[9],
  georgiaPackage,
  balkanPackages[0],
  balkanPackages[1],
  balkanPackages[2],
  asiaPackages[0],
  asiaPackages[2],
  asiaPackages[1],
  africaPackages[0],
  africaPackages[1],
  africaPackages[2],
  africaPackages[4],
  europePackages[6],
  europePackages[7],
  // Keep remaining packages
  ...eastEuropePackages.filter((_, i) => i !== 0),
  ...azerbaijanPackages.slice(1),
  ...balkanPackages.slice(3),
  ...caucasusPackages.slice(1),
  ...asiaPackages.slice(3),
  ...africaPackages.slice(5),
  ...europePackages.filter((_, i) => ![0,6,7,9].includes(i)),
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
