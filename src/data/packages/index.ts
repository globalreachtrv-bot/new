
import { PackageItem } from "./types";
import { turkeyPackages } from "./turkeyPackages";
import { balkanPackages } from "./balkanPackages";
import { caucasusPackages } from "./caucasusPackages"; 
import { asiaPackages } from "./asiaPackages";
import { africaPackages } from "./africaPackages";
import { sriLankaPackages } from "./sriLankaPackages";
import { indiaPackages } from "./indiaPackages";
import { vietnamPackages } from "./vietnamPackages";

// Combine all package arrays
export const packagesData: PackageItem[] = [
  ...turkeyPackages,
  ...balkanPackages,
  ...caucasusPackages,
  ...asiaPackages,
  ...africaPackages,
  ...sriLankaPackages,
  ...indiaPackages,
  ...vietnamPackages
];

// Re-export the PackageItem type
export type { PackageItem } from "./types";
