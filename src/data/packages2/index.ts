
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
import { vietnamPackages } from "./vietnamPackages";
import { polandPackages } from "./polandPackages";
import { russiaPackages } from "./russiaPackages";
import { mauritiusPackages } from "./mauritiusPackages";
import { malaysiaPackages } from "./malaysiaPackages";
import { trabzonPackages } from "./trabzonPackages";
import { moroccoPackages } from "./countries/morocco-packages";
import { tunisiaPackages } from "./countries/tunisia-packages";
import { algeriaPackages } from "./countries/algeria-packages";
import { southAfricaPackages } from "./countries/south-africa-packages";
import { usaPackages } from "./countries/usa-packages";
import { greecePackages } from "./countries/greece-packages";
import { philippinesPackages } from "./countries/philippines-packages";
import { kyrgyzstanPackages } from "./countries/kyrgyzstan-packages";
import { indiaPackages } from "./countries/india-packages";
import { sriLankaPackages } from "./countries/sri-lanka-packages";
import { thailandPackages } from "./countries/thailand-packages";
import { centralAsiaPackages } from "./countries/central-asia-packages";

// Helper function to safely add packages
const safelyAddPackage = (pkg: PackageItem | undefined): PackageItem[] => {
  return pkg ? [pkg] : [];
};

// Create a full array of all available packages
const allPackages: PackageItem[] = [
  ...(Array.isArray(vietnamPackages) ? vietnamPackages : []),
  ...(Array.isArray(turkishPackages) ? turkishPackages : []),
  ...(Array.isArray(trabzonPackages) ? trabzonPackages : []),
  ...(Array.isArray(balkanPackages) ? balkanPackages : []),
  ...(Array.isArray(polandPackages) ? polandPackages : []),
  ...(Array.isArray(russiaPackages) ? russiaPackages : []),
  ...(Array.isArray(malaysiaPackages) ? malaysiaPackages : []),
  ...(Array.isArray(mauritiusPackages) ? mauritiusPackages : []),
  ...(Array.isArray(europePackages) ? europePackages : []),
  ...(Array.isArray(asiaPackages) ? asiaPackages : []),
  ...(Array.isArray(ethiopiaPackages) ? ethiopiaPackages : []),
  ...(Array.isArray(salalahPackages) ? salalahPackages : []),
  ...(Array.isArray(ukrainePackages) ? ukrainePackages : []),
  ...(Array.isArray(moroccoPackages) ? moroccoPackages : []),
  ...(Array.isArray(tunisiaPackages) ? tunisiaPackages : []),
  ...(Array.isArray(algeriaPackages) ? algeriaPackages : []),
  ...(Array.isArray(southAfricaPackages) ? southAfricaPackages : []),
  ...(Array.isArray(usaPackages) ? usaPackages : []),
  ...(Array.isArray(greecePackages) ? greecePackages : []),
  ...(Array.isArray(philippinesPackages) ? philippinesPackages : []),
  ...(Array.isArray(kyrgyzstanPackages) ? kyrgyzstanPackages : []),
  ...(Array.isArray(indiaPackages) ? indiaPackages : []),
  ...(Array.isArray(sriLankaPackages) ? sriLankaPackages : []),
  ...(Array.isArray(thailandPackages) ? thailandPackages : []),
  ...(Array.isArray(centralAsiaPackages) ? centralAsiaPackages : []),
  ...(Array.isArray(caucasusPackages) ? caucasusPackages : []),
  ...(Array.isArray(africaPackages) ? africaPackages : []),
];

// Filter out any undefined or invalid packages and assign unique IDs
export const packages = allPackages
  .filter(pkg => pkg && typeof pkg === 'object' && 'id' in pkg)
  .map((pkg, index) => {
    if (!pkg.id) {
      return {
        ...pkg,
        id: 2000 + index
      };
    }
    return pkg;
  });

// Export types and individual package collections
export type { PackageItem } from "./types";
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
  vietnamPackages,
  polandPackages,
  russiaPackages,
  mauritiusPackages,
  malaysiaPackages,
  trabzonPackages,
  moroccoPackages,
  tunisiaPackages,
  algeriaPackages,
  southAfricaPackages,
  usaPackages,
  greecePackages,
  philippinesPackages,
  kyrgyzstanPackages,
  indiaPackages,
  sriLankaPackages,
  thailandPackages,
  centralAsiaPackages
};
