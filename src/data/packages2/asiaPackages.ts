
import { PackageItem } from "./types";
import { chinaPackage } from "./packages/china";
import { philippinesPackage } from "./packages/philippines";
import { uzbekistanPackage } from "./packages/uzbekistan";

// Export all Asia packages together
export const asiaPackages: PackageItem[] = [
  chinaPackage,
  philippinesPackage,
  uzbekistanPackage
];
