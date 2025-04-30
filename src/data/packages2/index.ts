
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
import { azerbaijanPackages } from "./azerbaijanPackages";
import { englandScotlandPackages } from "./packages/england-scotland";
import { georgiaPackage } from "./packages/georgia";
import { indiaPackage } from "./packages/india";
import { vietnamPackages } from "./packages/vietnam";

// ترتيب خاص للباقات حسب المجموعات المطلوبة
export const packagesData: PackageItem[] = [
  // مجموعة فيتنام (إضافة جديدة)
  ...(vietnamPackages.length >= 3 ? vietnamPackages.slice(0, 3) : vietnamPackages),
  
  // مجموعة تايلاند
  ...(thaiPackages.length >= 3 ? thaiPackages.slice(0, 3) : thaiPackages),
  
  // مجموعة ماليزيا
  ...(malaysiaPackages.length >= 3 ? malaysiaPackages.slice(0, 3) : malaysiaPackages),
  
  // مجموعة تركيا
  ...(turkishPackages.length >= 3 ? turkishPackages.slice(0, 3) : turkishPackages),
  
  // مجموعة أذربيجان
  ...(azerbaijanPackages.length >= 3 ? azerbaijanPackages.slice(0, 3) : azerbaijanPackages),
  
  // مجموعة جورجيا - نتأكد من وجود باكج جورجيا
  georgiaPackage,
  
  // مجموعة الهند
  indiaPackage,
  
  // مجموعة القوقاز
  ...(caucasusPackages.length >= 2 ? caucasusPackages.slice(0, 2) : caucasusPackages),
  
  // مجموعة البوسنة والبانيا
  ...(balkanPackages.length >= 3 ? balkanPackages.slice(0, 3) : balkanPackages),
  
  // مجموعة سنغفورة والفلبين والصين
  ...(asiaPackages.length >= 3 ? [asiaPackages[0], asiaPackages[2], asiaPackages[1]].slice(0, 3) : asiaPackages),
  
  // مجموعة المغرب وتونس والجزائر
  ...(africaPackages.length >= 3 ? africaPackages.slice(0, 3) : africaPackages),
  
  // مجموعة روسيا وبولندا واسبانيا
  ...(eastEuropePackages.length >= 3 ? [eastEuropePackages[2], eastEuropePackages[1]] : eastEuropePackages),
  ...(europePackages.filter(pkg => pkg.title.includes("اسبانيا") || pkg.destinations.includes("اسبانيا")).slice(0, 1)),
  
  // مجموعة انجلترا واسكتلندا وأمريكا
  ...(englandScotlandPackages.length > 0 ? [englandScotlandPackages[0]] : []),
  ...(europePackages.filter(pkg => pkg.title.includes("أمريكا") || pkg.destinations.includes("أمريكا")).slice(0, 2)),
  
  // مجموعة إيطاليا واوكرانيا وأوزبكستان
  ...(europePackages.filter(pkg => pkg.title.includes("إيطاليا") || pkg.destinations.includes("إيطاليا")).slice(0, 1)),
  ...(ukrainePackages.length > 0 ? [ukrainePackages[0]] : []),
  ...(asiaPackages.filter(pkg => pkg.title.includes("أوزبكستان") || pkg.destinations.includes("أوزبكستان")).slice(0, 1)),
  
  // مجموعة جنوب افريقيا وتنزانيا وكينيا
  ...(africaPackages.filter(pkg => pkg.title.includes("جنوب افريقيا") || pkg.destinations.includes("جنوب افريقيا")).slice(0, 1)),
  ...(africaPackages.filter(pkg => pkg.title.includes("تنزانيا") || pkg.destinations.includes("تنزانيا")).slice(0, 1)),
  ...(africaPackages.filter(pkg => pkg.title.includes("كينيا") || pkg.destinations.includes("كينيا")).slice(0, 1)),
  
  // أرمينيا
  ...(caucasusPackages.filter(pkg => pkg.title.includes("أرمينيا") || pkg.destinations.includes("أرمينيا")).slice(0, 1)),
  
  // باقي الباقات إذا كانت موجودة
  ...(vietnamPackages.length > 3 ? vietnamPackages.slice(3) : []),
  ...(thaiPackages.length > 3 ? thaiPackages.slice(3) : []),
  ...(malaysiaPackages.length > 3 ? malaysiaPackages.slice(3) : []),
  ...(turkishPackages.length > 3 ? turkishPackages.slice(3) : []),
  ...(azerbaijanPackages.length > 3 ? azerbaijanPackages.slice(3) : []),
  ...(caucasusPackages.length > 3 ? caucasusPackages.slice(3) : []),
  ...(balkanPackages.length > 3 ? balkanPackages.slice(3) : []),
  ...(asiaPackages.length > 4 ? asiaPackages.slice(4) : []),
  ...(africaPackages.length > 5 ? africaPackages.slice(5) : []),
  ...(europePackages.filter((_, i) => ![0, 6].includes(i))),
  ...ethiopiaPackages,
  ...salalahPackages,
  ...(ukrainePackages.length > 1 ? ukrainePackages.slice(1) : []),
  ...(englandScotlandPackages.length > 1 ? englandScotlandPackages.slice(1) : []),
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
  azerbaijanPackages,
  englandScotlandPackages,
  vietnamPackages
};
