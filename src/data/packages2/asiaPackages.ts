
import { PackageItem } from "./types";
import { chinaPackage } from "./packages/china";
import { philippinesPackage } from "./packages/philippines";
import { uzbekistanPackage } from "./packages/uzbekistan";
import { singaporePackage } from "./packages/singapore";
import { japanPackage } from "./packages/japan";
import { koreaPackage } from "./packages/korea";

// Export all Asia packages together
export const asiaPackages: PackageItem[] = [
  chinaPackage,  // الصين
  koreaPackage,  // كوريا
  japanPackage,  // اليابان
  singaporePackage,  // سنغافورة
  philippinesPackage,
  uzbekistanPackage
];
