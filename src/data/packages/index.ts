
import { balkanPackages } from "./balkanPackages";
import { caucasusPackages } from "./caucasusPackages";
import { turkeyPackages } from "./turkeyPackages";
import { africaPackages } from "./africaPackages";
import { sriLankaPackages } from "./sriLankaPackages";
import { indiaPackages } from "./indiaPackages";
import { vietnamPackages } from "./vietnamPackages";
import { asiaPackages } from "./asiaPackages";
import { PackageItem } from "./types";

// Combine all packages
export const packagesData: PackageItem[] = [
  ...balkanPackages,
  ...caucasusPackages,
  ...turkeyPackages,
  ...africaPackages,
  ...sriLankaPackages,
  ...indiaPackages,
  ...vietnamPackages,
  ...asiaPackages
];

export type { PackageItem } from "./types";
