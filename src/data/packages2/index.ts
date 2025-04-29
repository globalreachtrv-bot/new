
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
// تم إزالة استيراد azerbaijanPackages هنا
import { englandScotlandPackages } from "./packages/england-scotland";
import { georgiaPackage } from "./packages/georgia";
import { greecePackages } from "./packages/greece";
import { indiaPackages } from "./packages/india";
import { portugalPackages } from "./packages/portugal";
import { vietnamPackages } from "./packages/vietnam";

// إصلاح استيراد sri lanka
import { default as sriLankaPackage } from "./packages/srilanka";
const sriLankaPackages = Array.isArray(sriLankaPackage) ? sriLankaPackage : [sriLankaPackage];

// ترتيب خاص للباقات حسب المجموعات المطلوبة
export const packagesData: PackageItem[] = [
  // مجموعة تايلاند
  ...(thaiPackages.length >= 3 ? thaiPackages.slice(0, 3) : thaiPackages),
  
  // مجموعة ماليزيا
  ...(malaysiaPackages.length >= 3 ? malaysiaPackages.slice(0, 3) : malaysiaPackages),
  
  // مجموعة تركيا
  ...(turkishPackages.length >= 3 ? turkishPackages.slice(0, 3) : turkishPackages),
  
  // تم إزالة مجموعة أذربيجان
  
  // مجموعة جورجيا - نتأكد من وجود باكج جورجيا
  georgiaPackage,
  ...(caucasusPackages.length >= 2 ? caucasusPackages.slice(0, 2) : caucasusPackages),
  
  // مجموعة البوسنة والبانيا
  ...(balkanPackages.length >= 3 ? balkanPackages.slice(0, 3) : balkanPackages),
  
  // مجموعة سنغفورة والفلبين والصين
  asiaPackages[0], // سنغفورة
  asiaPackages[2], // الفلبين
  asiaPackages[1], // الصين
  
  // مجموعة المغرب وتونس والجزائر
  africaPackages[0], // المغرب
  africaPackages[1], // تونس
  africaPackages[2], // الجزائر
  
  // مجموعة روسيا وبولندا واسبانيا
  eastEuropePackages[2], // روسيا
  eastEuropePackages[1], // بولندا
  europePackages[6], // اسبانيا
  
  // مجموعة انجلترا واسكتلندا وأمريكا
  ...(englandScotlandPackages.length > 0 ? [englandScotlandPackages[0]] : []),
  ...(europePackages.filter(pkg => pkg.title.includes("أمريكا") || pkg.destinations.includes("أمريكا")).slice(0, 2)),
  
  // مجموعة إيطاليا واوكرانيا وأوزبكستان
  ...(europePackages.filter(pkg => pkg.title.includes("إيطاليا") || pkg.destinations.includes("إيطاليا")).slice(0, 1)),
  ...(ukrainePackages.length > 0 ? [ukrainePackages[0]] : []),
  asiaPackages[3], // أوزبكستان
  
  // مجموعة جنوب افريقيا وتنزانيا وكينيا
  africaPackages[4], // جنوب افريقيا
  ...(africaPackages.filter(pkg => pkg.title.includes("تنزانيا") || pkg.destinations.includes("تنزانيا")).slice(0, 1)),
  ...(africaPackages.filter(pkg => pkg.title.includes("كينيا") || pkg.destinations.includes("كينيا")).slice(0, 1)),
  
  // أرمينيا وصربيا
  ...(caucasusPackages.filter(pkg => pkg.title.includes("أرمينيا") || pkg.destinations.includes("أرمينيا")).slice(0, 1)),
  ...(balkanPackages.filter(pkg => pkg.title.includes("صربيا") || pkg.destinations.includes("صربيا")).slice(0, 1)),
  
  // إضافة باكج اليونان الجديد
  ...(greecePackages.length > 0 ? [greecePackages[0]] : []),
  
  // إضافة الباقات الجديدة
  ...(sriLankaPackages.length > 0 ? [sriLankaPackages[0]] : []),
  ...(indiaPackages.length > 0 ? [indiaPackages[0]] : []),
  ...(portugalPackages.length > 0 ? [portugalPackages[0]] : []),
  ...(vietnamPackages.length > 0 ? [vietnamPackages[0]] : []),
  
  // باقي الباقات إذا كانت موجودة
  ...(thaiPackages.length > 3 ? thaiPackages.slice(3) : []),
  ...(malaysiaPackages.length > 3 ? malaysiaPackages.slice(3) : []),
  ...(turkishPackages.length > 3 ? turkishPackages.slice(3) : []),
  // تم إزالة باقي باقات أذربيجان
  ...(caucasusPackages.length > 3 ? caucasusPackages.slice(3) : []),
  ...(balkanPackages.length > 3 ? balkanPackages.slice(3) : []),
  ...(asiaPackages.length > 4 ? asiaPackages.slice(4) : []),
  ...(africaPackages.length > 5 ? africaPackages.slice(5) : []),
  ...(europePackages.filter((_, i) => ![0, 6].includes(i))),
  ...ethiopiaPackages,
  ...salalahPackages,
  ...(ukrainePackages.length > 1 ? ukrainePackages.slice(1) : []),
  ...(englandScotlandPackages.length > 1 ? englandScotlandPackages.slice(1) : []),
  ...(greecePackages.length > 1 ? greecePackages.slice(1) : []),
  ...(sriLankaPackages.length > 1 ? sriLankaPackages.slice(1) : []),
  ...(indiaPackages.length > 1 ? indiaPackages.slice(1) : []),
  ...(portugalPackages.length > 1 ? portugalPackages.slice(1) : []),
  ...(vietnamPackages.length > 1 ? vietnamPackages.slice(1) : []),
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
  // تم إزالة تصدير azerbaijanPackages هنا
  englandScotlandPackages,
  greecePackages,
  sriLankaPackages,
  indiaPackages,
  portugalPackages,
  vietnamPackages
};
