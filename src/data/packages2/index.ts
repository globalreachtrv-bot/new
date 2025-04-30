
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
import { thaiPackages } from "./thaiPackages";
import { malaysiaPackages } from "./malaysiaPackages";
import { eastEuropePackages } from "./eastEuropePackages";
import { englandScotlandPackages } from "./packages/england-scotland";
import { georgiaPackage } from "./packages/georgia";
import { indiaPackage } from "./packages/india";
import { vietnamPackages } from "./packages/vietnam";
import { japanPackage } from "./packages/japan";
import { koreaPackage } from "./packages/korea";

// ترتيب الباقات حسب الطلب المحدد من المستخدم
export const packagesData: PackageItem[] = [
  // مجموعة فيتنام
  ...(vietnamPackages.filter(pkg => pkg.title.includes("باكج فيتنام") && !pkg.title.includes("2") && !pkg.title.includes("3")).slice(0, 1)),
  ...(vietnamPackages.filter(pkg => pkg.title.includes("باكج فيتنام 2")).slice(0, 1)),
  ...(vietnamPackages.filter(pkg => pkg.title.includes("باكج فيتنام 3")).slice(0, 1)),

  // مجموعة تايلاند
  ...(thaiPackages.filter(pkg => pkg.title.includes("باكج تايلاند") && !pkg.title.includes("2") && !pkg.title.includes("3")).slice(0, 1)),
  ...(thaiPackages.filter(pkg => pkg.title.includes("باكج تايلاند 2")).slice(0, 1)),
  ...(thaiPackages.filter(pkg => pkg.title.includes("باكج تايلاند 3")).slice(0, 1)),
  
  // مجموعة ماليزيا
  ...(malaysiaPackages.filter(pkg => pkg.title.includes("باكج ماليزيا") && !pkg.title.includes("2") && !pkg.title.includes("3")).slice(0, 1)),
  ...(malaysiaPackages.filter(pkg => pkg.title.includes("باكج ماليزيا 2")).slice(0, 1)),
  ...(malaysiaPackages.filter(pkg => pkg.title.includes("باكج ماليزيا 3")).slice(0, 1)),
  
  // مجموعة روسيا وبولندا واسبانيا
  ...(eastEuropePackages.filter(pkg => pkg.title.includes("باكج روسيا") || pkg.destinations.includes("روسيا")).slice(0, 1)),
  ...(eastEuropePackages.filter(pkg => pkg.title.includes("باكج بولندا") || pkg.destinations.includes("بولندا")).slice(0, 1)),
  ...(europePackages.filter(pkg => pkg.title.includes("باكج اسبانيا") || pkg.destinations.includes("اسبانيا")).slice(0, 1)),
  
  // مجموعة امريكا وانجلترا واسكتلندا
  ...(europePackages.filter(pkg => pkg.title.includes("باكج امريكا") || pkg.destinations.includes("امريكا")).slice(0, 1)),
  ...(europePackages.filter(pkg => pkg.title.includes("باكج نيويورك") || pkg.destinations.includes("نيويورك")).slice(0, 1)),
  ...(englandScotlandPackages.length > 0 ? [englandScotlandPackages[0]] : []),
  
  // مجموعة البوسنه والهرسك والبانيا
  ...(balkanPackages.filter(pkg => (pkg.title.includes("باكج البوسنه") || pkg.destinations.includes("البوسنه")) && !pkg.title.includes("2")).slice(0, 1)),
  ...(balkanPackages.filter(pkg => pkg.title.includes("باكج البوسنه") && pkg.title.includes("2")).slice(0, 1)),
  ...(balkanPackages.filter(pkg => pkg.title.includes("باكج البانيا") || pkg.destinations.includes("البانيا")).slice(0, 1)),
  
  // مجموعة الصين وسنغفورا وكوريا
  ...(asiaPackages.filter(pkg => pkg.title.includes("باكج الصين") || pkg.destinations.includes("الصين")).slice(0, 1)),
  ...(asiaPackages.filter(pkg => pkg.title.includes("باكج سنغفورا") || pkg.destinations.includes("سنغفورة") || pkg.destinations.includes("سنغافورة")).slice(0, 1)),
  koreaPackage,
  
  // مجموعة المغرب والجزائر وتونس
  ...(africaPackages.filter(pkg => pkg.title.includes("باكج المغرب") || pkg.destinations.includes("المغرب")).slice(0, 1)),
  ...(africaPackages.filter(pkg => pkg.title.includes("باكج الجزائر") || pkg.destinations.includes("الجزائر")).slice(0, 1)),
  ...(africaPackages.filter(pkg => pkg.title.includes("باكج تونس") || pkg.destinations.includes("تونس")).slice(0, 1)),
  
  // مجموعة اليونان وقبرص وايطاليا
  ...(europePackages.filter(pkg => pkg.title.includes("باكج اليونان") || pkg.destinations.includes("اليونان")).slice(0, 1)),
  ...(europePackages.filter(pkg => pkg.title.includes("باكج قبرص") || pkg.destinations.includes("قبرص")).slice(0, 1)),
  ...(europePackages.filter(pkg => pkg.title.includes("باكج ايطاليا") || pkg.destinations.includes("ايطاليا") || pkg.destinations.includes("إيطاليا")).slice(0, 1)),
  
  // باقي الباقات التي لم يتم تضمينها في المجموعات أعلاه
  ...(vietnamPackages.filter(pkg => 
    !pkg.title.includes("باكج فيتنام") || 
    (pkg.title.includes("باكج فيتنام") && !pkg.title.includes("2") && !pkg.title.includes("3") && vietnamPackages.filter(p => p.title.includes("باكج فيتنام") && !p.title.includes("2") && !p.title.includes("3")).indexOf(pkg) > 0) ||
    (pkg.title.includes("باكج فيتنام 2") && vietnamPackages.filter(p => p.title.includes("باكج فيتنام 2")).indexOf(pkg) > 0) ||
    (pkg.title.includes("باكج فيتنام 3") && vietnamPackages.filter(p => p.title.includes("باكج فيتنام 3")).indexOf(pkg) > 0)
  )),
  
  // أي باقات أخرى (يمكن إضافة مجموعات أخرى حسب الطلب لاحقًا)
  ...(turkishPackages),
  ...(caucasusPackages),
  japanPackage,
  georgiaPackage,
  indiaPackage,
  ...(ethiopiaPackages),
  ...(salalahPackages),
  ...(ukrainePackages),
];

// For backward compatibility, export packages as an alias
export const packages = packagesData;

// Export the PackageItem type
export type { PackageItem } from "./types";

// Export all individual package collections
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
  thaiPackages,
  malaysiaPackages,
  eastEuropePackages,
  englandScotlandPackages,
  vietnamPackages,
  japanPackage,
  koreaPackage
};
