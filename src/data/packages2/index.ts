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

// Define the order of packages as requested by the user
export const packagesData: PackageItem[] = [
  // First row: Turkey packages
  turkishPackages[0],
  turkishPackages[1],
  europePackages[7],
  
  // Second row: Bosnia and Azerbaijan packages
  balkanPackages[0],
  caucasusPackages[0],
  europePackages[9],
  
  // Vietnam packages
  ...vietnamPackages,
  
  // Poland packages
  ...polandPackages,
  
  // Russia packages
  ...russiaPackages,
  
  // Mauritius packages
  ...mauritiusPackages,
  
  // Malaysia packages
  ...malaysiaPackages,
  
  // Trabzon packages
  ...trabzonPackages,
  
  // Remaining packages (keep the same order)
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
  vietnamPackages,
  polandPackages,
  russiaPackages,
  mauritiusPackages,
  malaysiaPackages,
  trabzonPackages
};
