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
  asia: asiaPackages?.length
});

// Create a full array of all available packages
const allPackages: PackageItem[] = [
  ...(Array.isArray(turkishPackages) ? turkishPackages : []),
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("تركيا (اسطنبول)"))),
  ...(Array.isArray(trabzonPackages) ? trabzonPackages : []),
  ...safelyAddPackage(caucasusPackages.find(pkg => pkg.title.includes("باكو"))),
  ...(Array.isArray(balkanPackages) ? balkanPackages : []),
  ...(Array.isArray(polandPackages) ? polandPackages : []),
  ...(Array.isArray(russiaPackages) ? russiaPackages : []),
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("إسبانيا") || pkg.title.includes("Spain"))),
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("إيطاليا") || pkg.title.includes("Italy"))),
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("ميلانو") || pkg.title.includes("Milan"))),
  ...(Array.isArray(malaysiaPackages) ? malaysiaPackages : []),
  ...(Array.isArray(mauritiusPackages) ? mauritiusPackages : []),
  ...(Array.isArray(europePackages) ? europePackages : []),
  ...(Array.isArray(balkanPackages) ? balkanPackages : []),
  ...(Array.isArray(asiaPackages) ? asiaPackages : []),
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
  trabzonPackages
};
