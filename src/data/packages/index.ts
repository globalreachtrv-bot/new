
import { balkanPackages } from "./balkanPackages";
import { caucasusPackages } from "./caucasusPackages";
import { turkeyPackages } from "./turkeyPackages";
import { africaPackages } from "./africaPackages";
import { sriLankaPackages } from "./sriLankaPackages";
import { indiaPackages } from "./indiaPackages";
import { vietnamPackages } from "./vietnamPackages";
import { asiaPackages } from "./asiaPackages";
import { portugalPackages } from "./portugalPackages";
import { ethiopiaPackages } from "./ethiopiaPackages";
import { salalahPackages } from "./salalahPackages";
import { ukrainePackages } from "./ukrainePackages";
import { azerbaijanPackages } from "./azerbaijanPackages";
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
  ...asiaPackages,
  ...portugalPackages,
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages,
  ...azerbaijanPackages
];

export type { PackageItem } from "./types";
