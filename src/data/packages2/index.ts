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
import { georgiaPackage, georgia2Package, georgia3Package } from "./packages/georgia";
import { indiaPackage } from "./packages/india";
import { vietnamPackages } from "./packages/vietnam";
import { japanPackage } from "./packages/japan";
import { koreaPackage } from "./packages/korea";
import { singaporePackage } from "./packages/singapore";
import { chinaPackage } from "./packages/china";

// ترتيب الباقات حسب الطلب المحدد من المستخدم
export const packagesData: PackageItem[] = [
  // 1. مجموعة فيتنام
  ...(vietnamPackages.filter(pkg => pkg.title === "باكج فيتنام")),
  ...(vietnamPackages.filter(pkg => pkg.title === "باكج فيتنام 2")),
  ...(vietnamPackages.filter(pkg => pkg.title === "باكج فيتنام 3")),

  // 2. مجموعة تايلاند
  ...(thaiPackages.filter(pkg => pkg.title === "باكج تايلاند")),
  ...(thaiPackages.filter(pkg => pkg.title === "باكج تايلاند 2")),
  ...(thaiPackages.filter(pkg => pkg.title === "باكج تايلاند 3")),
  
  // 3. مجموعة ماليزيا
  ...(malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا")),
  ...(malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا 2")),
  ...(malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا 3")),
  
  // 4. مجموعة روسيا وبولندا واسبانيا
  ...(eastEuropePackages.filter(pkg => pkg.title.includes("باكج روسيا") || pkg.destinations.includes("روسيا"))),
  ...(eastEuropePackages.filter(pkg => pkg.title.includes("باكج بولندا") || pkg.destinations.includes("بولندا"))),
  ...(europePackages.filter(pkg => pkg.title.includes("باكج اسبانيا") || pkg.destinations.includes("اسبانيا"))),
  
  // 5. مجموعة امريكا وانجلترا واسكتلندا
  ...(europePackages.filter(pkg => pkg.title.includes("باكج امريكا") || pkg.destinations.includes("امريكا"))),
  ...(europePackages.filter(pkg => pkg.title.includes("باكج نيويورك") || pkg.destinations.includes("نيويورك"))),
  ...(englandScotlandPackages),
  
  // 6. مجموعة البوسنه والهرسك والبانيا
  ...(balkanPackages.filter(pkg => pkg.title === "باكج البوسنه و الهرسك")),
  ...(balkanPackages.filter(pkg => pkg.title === "باكج البوسنه والهرسك 2")),
  ...(balkanPackages.filter(pkg => pkg.title.includes("باكج البانيا") || pkg.destinations.includes("البانيا"))),
  
  // 7. مجموعة الصين وكوريا واليابان وسنغفورا
  chinaPackage,
  koreaPackage,
  japanPackage,
  singaporePackage,
  
  // 8. مجموعة السفاري الأفريقية - تم تجميع كينيا وتنزانيا وجنوب افريقيا معًا
  ...(africaPackages.filter(pkg => pkg.title === "باكج جنوب افريقيا")),
  ...(europePackages.filter(pkg => pkg.title === "باكج كينيا سفاري")),
  ...(europePackages.filter(pkg => pkg.title === "باكج تنزانيا سفاري")),
  
  // 9. مجموعة المغرب والجزائر وتونس
  ...(africaPackages.filter(pkg => pkg.title.includes("باكج المغرب") || pkg.destinations.includes("المغرب"))),
  ...(africaPackages.filter(pkg => pkg.title.includes("باكج الجزائر") || pkg.destinations.includes("الجزائر"))),
  ...(africaPackages.filter(pkg => pkg.title.includes("باكج تونس") || pkg.destinations.includes("تونس"))),
  
  // 10. مجموعة اليونان وقبرص وايطاليا
  ...(europePackages.filter(pkg => pkg.title.includes("باكج اليونان") || pkg.destinations.includes("اليونان"))),
  ...(europePackages.filter(pkg => pkg.title.includes("باكج قبرص") || pkg.destinations.includes("قبرص"))),
  ...(europePackages.filter(pkg => pkg.title.includes("باكج ايطاليا") || pkg.destinations.includes("ايطاليا") || pkg.destinations.includes("إيطاليا"))),
  
  // 11. مجموعة أذربيجان - أضفنا باكج اذربيجان 2 هنا
  ...(caucasusPackages.filter(pkg => pkg.title.includes("باكج اذربيجان"))),
  
  // 12. مجموعة جورجيا - أضفنا الباقات الثلاثة هنا
  georgiaPackage,
  georgia2Package,
  georgia3Package,
  
  // إضافة باقة طرابزون تركيا إلى المجموعات المعروضة
  ...(eastEuropePackages.filter(pkg => pkg.title.includes("باكج طرابزون") || pkg.destinations.includes("طرابزون"))),
  
  // باقي الباقات التي لم يتم تضمينها في المجموعات أعلاه
  ...(turkishPackages),
  ...(caucasusPackages.filter(pkg => !pkg.title.includes("باكج اذربيجان"))),
  indiaPackage,
  ...(ethiopiaPackages),
  ...(salalahPackages),
  ...(ukrainePackages),
  
  // باقي الباقات من المجموعات المذكورة أعلاه التي لم يتم إدراجها بالضبط في الترتيب
  ...(vietnamPackages.filter(pkg => !["باكج فيتنام", "باكج فيتنام 2", "باكج فيتنام 3"].includes(pkg.title))),
  ...(thaiPackages.filter(pkg => !["باكج تايلاند", "باكج تايلاند 2", "باكج تايلاند 3"].includes(pkg.title))),
  ...(malaysiaPackages.filter(pkg => !["باكج ماليزيا", "باكج ماليزيا 2", "باكج ماليزيا 3"].includes(pkg.title))),
  ...(balkanPackages.filter(pkg => !["باكج البوسنه و الهرسك", "باكج البوسنه والهرسك 2"].includes(pkg.title) && !pkg.title.includes("باكج البانيا"))),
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
  koreaPackage,
  singaporePackage,
  chinaPackage,
  georgiaPackage,
  georgia2Package,
  georgia3Package
};
