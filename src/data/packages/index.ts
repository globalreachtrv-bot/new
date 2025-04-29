
import { balkanPackages } from "./balkanPackages";
import { caucasusPackages } from "./caucasusPackages";
import { turkeyPackages } from "./turkeyPackages";
import { africaPackages } from "./africaPackages";
// Removed sriLankaPackages import
import { indiaPackages } from "./indiaPackages";
import { vietnamPackages } from "./vietnamPackages";
import { asiaPackages } from "./asiaPackages";
import { portugalPackages } from "./portugalPackages";
import { ethiopiaPackages } from "./ethiopiaPackages";
import { salalahPackages } from "./salalahPackages";
import { ukrainePackages } from "./ukrainePackages";
import { PackageItem } from "./types";

// Combine all packages
export const packagesData: PackageItem[] = [
  ...balkanPackages,
  ...caucasusPackages,
  ...turkeyPackages,
  ...africaPackages,
  // ...sriLankaPackages removed
  ...indiaPackages,
  ...vietnamPackages,
  ...asiaPackages,
  ...portugalPackages,
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages
];

export type { PackageItem } from "./types";
