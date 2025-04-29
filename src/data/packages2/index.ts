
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
// Azerbaijan packages empty
import { englandScotlandPackages } from "./packages/england-scotland";
import { georgiaPackage } from "./packages/georgia";
import { greecePackages } from "./packages/greece";
import { indiaPackages } from "./packages/india";
import { portugalPackages } from "./packages/portugal";
import { vietnamPackages } from "./packages/vietnam";

// Sri Lanka packages removed

// Special ordering for packages by required groups
export const packagesData: PackageItem[] = [
  // Thailand group
  ...(thaiPackages.length >= 3 ? thaiPackages.slice(0, 3) : thaiPackages),
  
  // Malaysia group
  ...(malaysiaPackages.length >= 3 ? malaysiaPackages.slice(0, 3) : malaysiaPackages),
  
  // Turkey group
  ...(turkishPackages.length >= 3 ? turkishPackages.slice(0, 3) : turkishPackages),
  
  // Azerbaijan group removed
  
  // Georgia group - ensure Georgia package exists
  georgiaPackage,
  ...(caucasusPackages.length >= 2 ? caucasusPackages.slice(0, 2) : caucasusPackages),
  
  // Bosnia and Albania group
  ...(balkanPackages.length >= 3 ? balkanPackages.slice(0, 3) : balkanPackages),
  
  // Singapore, Philippines and China group
  asiaPackages[0], // Singapore
  asiaPackages[2], // Philippines
  asiaPackages[1], // China
  
  // Morocco, Tunisia and Algeria group
  africaPackages[0], // Morocco
  africaPackages[1], // Tunisia
  africaPackages[2], // Algeria
  
  // Russia, Poland and Spain group
  eastEuropePackages[2], // Russia
  eastEuropePackages[1], // Poland
  europePackages[6], // Spain
  
  // England, Scotland and America group
  ...(englandScotlandPackages.length > 0 ? [englandScotlandPackages[0]] : []),
  ...(europePackages.filter(pkg => pkg.title.includes("أمريكا") || pkg.destinations.includes("أمريكا")).slice(0, 2)),
  
  // Italy, Ukraine and Uzbekistan group
  ...(europePackages.filter(pkg => pkg.title.includes("إيطاليا") || pkg.destinations.includes("إيطاليا")).slice(0, 1)),
  ...(ukrainePackages.length > 0 ? [ukrainePackages[0]] : []),
  asiaPackages[3], // Uzbekistan
  
  // South Africa, Tanzania and Kenya group
  africaPackages[4], // South Africa
  ...(africaPackages.filter(pkg => pkg.title.includes("تنزانيا") || pkg.destinations.includes("تنزانيا")).slice(0, 1)),
  ...(africaPackages.filter(pkg => pkg.title.includes("كينيا") || pkg.destinations.includes("كينيا")).slice(0, 1)),
  
  // Armenia and Serbia
  ...(caucasusPackages.filter(pkg => pkg.title.includes("أرمينيا") || pkg.destinations.includes("أرمينيا")).slice(0, 1)),
  ...(balkanPackages.filter(pkg => pkg.title.includes("صربيا") || pkg.destinations.includes("صربيا")).slice(0, 1)),
  
  // Add new Greece package
  ...(greecePackages.length > 0 ? [greecePackages[0]] : []),
  
  // Add new packages
  // Sri Lanka removed
  ...(indiaPackages.length > 0 ? [indiaPackages[0]] : []),
  ...(portugalPackages.length > 0 ? [portugalPackages[0]] : []),
  ...(vietnamPackages.length > 0 ? [vietnamPackages[0]] : []),
  
  // Rest of packages if they exist
  ...(thaiPackages.length > 3 ? thaiPackages.slice(3) : []),
  ...(malaysiaPackages.length > 3 ? malaysiaPackages.slice(3) : []),
  ...(turkishPackages.length > 3 ? turkishPackages.slice(3) : []),
  // Rest of Azerbaijan packages removed
  ...(caucasusPackages.length > 3 ? caucasusPackages.slice(3) : []),
  ...(balkanPackages.length > 3 ? balkanPackages.slice(3) : []),
  ...(asiaPackages.length > 4 ? asiaPackages.slice(4) : []),
  ...(africaPackages.length > 5 ? africaPackages.slice(5) : []),
  ...(europePackages.filter((_, i) => ![0, 6].includes(i))),
  ...ethiopiaPackages,
  ...salalahPackages,
  ...(ukrainePackages.length > 1 ? ukrainePackages.slice(1) : []),
  ...(englandScotlandPackages.length > 1 ? englandScotlandPackages.slice(1) : []),
  ...(greecePackages.length > 1 ? greecePackages.slice(1) : []),
  // Sri Lanka removed
  ...(indiaPackages.length > 1 ? indiaPackages.slice(1) : []),
  ...(portugalPackages.length > 1 ? portugalPackages.slice(1) : []),
  ...(vietnamPackages.length > 1 ? vietnamPackages.slice(1) : []),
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
  // azerbaijanPackages removed from exports
  englandScotlandPackages,
  greecePackages,
  // sriLankaPackages removed from exports
  indiaPackages,
  portugalPackages,
  vietnamPackages
};
