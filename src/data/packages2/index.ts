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

export const packagesData: PackageItem[] = [
  // Turkey packages in the specified order
  turkishPackages[0],     // باكج تركيا (إسطنبول - بورصة)
  turkishPackages[1],     // باكج شمال تركيا
  
  // Additional Turkish packages (if needed)
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("تركيا (اسطنبول)"))),  // باكج تركيا (اسطنبول)
  
  // Trabzon package
  ...trabzonPackages,     // باكج طربزون
  
  // Azerbaijan packages
  ...safelyAddPackage(caucasusPackages.find(pkg => pkg.title.includes("أذربيجان الشاملة"))),  // باكج أذربيجان الشاملة
  ...safelyAddPackage(caucasusPackages.find(pkg => pkg.title.includes("باكو"))),  // باكج اذربيجان (باكو)
  
  // Bosnia and Herzegovina package
  balkanPackages[0],  // باكج البوسنة والهرسك
  
  // Other packages in the specified order
  ...polandPackages,  // باكج بولندا
  ...russiaPackages,  // باكج روسيا

  // Additional packages (Spain, Italy)
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("إسبانيا") || pkg.title.includes("Spain"))),  // باكج اسبانيا
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("إيطاليا") || pkg.title.includes("Italy"))),  // باكج إيطاليا
  ...safelyAddPackage(europePackages.find(pkg => pkg.title.includes("ميلانو") || pkg.title.includes("Milan"))),  // باكج ايطاليا (ميلانو)

  // Add Malaysia package
  ...malaysiaPackages,

  // Remaining original packages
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
