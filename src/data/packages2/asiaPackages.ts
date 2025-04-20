
import { PackageItem } from "./types";
import { sriLankaPackages } from "./countries/sri-lanka-packages";
import { indiaPackages } from "./countries/india-packages";
import { kyrgyzstanPackages } from "./countries/kyrgyzstan-packages";
import { philippinesPackages } from "./countries/philippines-packages";
import { eastAsiaPackages } from "./countries/east-asia-packages";
import { centralAsiaPackages } from "./countries/central-asia-packages";
import { thailandPackages } from "./countries/thailand-packages";

// Reset ID counter for packages not needed here as it's handled in individual files

// Combine all Asia packages
export const asiaPackages: PackageItem[] = [
  ...sriLankaPackages,
  ...indiaPackages,
  ...kyrgyzstanPackages,
  ...philippinesPackages,
  ...eastAsiaPackages,
  ...centralAsiaPackages,
  ...thailandPackages
];

