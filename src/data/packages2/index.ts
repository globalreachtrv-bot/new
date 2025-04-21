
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
import { russiaPackages } from "./russiaPackages";
import { vietnamPackages } from "./vietnamPackages";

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

// Organize packages data for maintainability
export const packagesData: PackageItem[] = [
  ...thaiPackages,
  ...malaysiaPackages,
  ...eastEuropePackages,
  ...azerbaijanPackages,
  ...russiaPackages, // Russia package added directly after Azerbaijan packages
  ...vietnamPackages, // Vietnam 2 package added next to main offers after Russia
  // First row: Turkey packages
  turkishPackages[0],
  turkishPackages[1],
  europePackages[7],
  // Second row: Bosnia and Azerbaijan packages
  balkanPackages[0],
  caucasusPackages[0],
  europePackages[9],
  // Third row: Georgia and Armenia packages
  caucasusPackages[1],
  caucasusPackages[2],
  caucasusPackages[3],
  // Fourth row: America and Greece packages
  europePackages[1],
  europePackages[2],
  africaPackages[3],
  // Fifth row: Africa safari packages
  africaPackages[4],
  europePackages[6],
  europePackages[5],
  // Sixth row: North Africa packages
  africaPackages[0],
  africaPackages[1],
  africaPackages[2],
  // Remaining packages
  europePackages[0],
  europePackages[3],
  europePackages[4],
  europePackages[8],
  balkanPackages[1],
  balkanPackages[2],
  asiaPackages[0],
  asiaPackages[1],
  asiaPackages[2],
  asiaPackages[3],
  asiaPackages[4],
  asiaPackages[5],
  asiaPackages[6],
  asiaPackages[7],
  asiaPackages[8],
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages
];

// Alias for backward compatibility
export const packages = packagesData;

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
  russiaPackages,
  vietnamPackages
};
