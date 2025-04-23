
import { PackageItem } from "./types";
import { sriLankaPackage } from "./packages/sriLanka";
import { indiaPackage } from "./packages/india";
import { kyrgyzstanPackage } from "./packages/kyrgyzstan";
import { vietnamPackages } from "./packages/vietnam";
import { philippinesPackage } from "./packages/philippines";
import { chinaPackage } from "./packages/china";
import { uzbekistanPackage } from "./packages/uzbekistan";
import { koreaPackage } from "./packages/korea";
import { japanPackage } from "./packages/japan";

export {
  sriLankaPackage,
  indiaPackage,
  kyrgyzstanPackage,
  vietnamPackages,
  philippinesPackage,
  chinaPackage,
  uzbekistanPackage,
  koreaPackage,
  japanPackage
};

export const asiaPackages = [
  sriLankaPackage,
  indiaPackage,
  kyrgyzstanPackage,
  ...vietnamPackages,
  philippinesPackage,
  chinaPackage,
  uzbekistanPackage,
  koreaPackage,
  japanPackage
];
