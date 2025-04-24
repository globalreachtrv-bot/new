
import { PackageItem } from "./types";
import { chinaPackage } from "./packages/china";
import { philippinesPackage } from "./packages/philippines";
import { uzbekistanPackage } from "./packages/uzbekistan";
import { singaporePackage } from "./packages/singapore";

// Export all Asia packages together
export const asiaPackages: PackageItem[] = [
  singaporePackage,  // Add Singapore package at the beginning
  chinaPackage,
  philippinesPackage,
  uzbekistanPackage
];
