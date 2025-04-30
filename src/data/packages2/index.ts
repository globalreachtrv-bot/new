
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
import { vietnamPackages } from "./packages/vietnam";
import { japanPackage } from "./packages/japan";
import { koreaPackage } from "./packages/korea";
import { singaporePackage } from "./packages/singapore";
import { chinaPackage } from "./packages/china";

// ترتيب الباقات حسب الطلب المحدد من المستخدم
export const packagesData: PackageItem[] = [
  // 1. مجموعة تركيا - طرابزون - اسطنبول - بورصة - شمال تركيا
  // تأكد من وضع باكج تركيا (إسطنبول - بورصة) و باكج تركيا (اسطنبول) بجانب بعضهم البعض
  // البحث عن هذه الباقات بالاسم الدقيق
  ...turkishPackages.filter(pkg => pkg.title === "باكج تركيا (إسطنبول - بورصة)"),
  ...turkishPackages.filter(pkg => pkg.title === "باكج تركيا (اسطنبول)"),
  
  // باقي باقات تركيا
  ...eastEuropePackages.filter(pkg => pkg.title.includes("باكج طرابزون")),
  ...turkishPackages.filter(pkg => pkg.title.includes("باكج شمال تركيا")),
  
  // 2. مجموعة أذربيجان - تأكد من وضع باكج أذربيجان (باكو) بجانب باكج أذربيجان 2
  // البحث عن هذه الباقات بالاسم الدقيق
  ...caucasusPackages.filter(pkg => pkg.title === "باكج اذربيجان (باكو)"),
  ...caucasusPackages.filter(pkg => pkg.title === "باكج اذربيجان 2"),
  
  // باقي باقات اذربيجان
  ...caucasusPackages.filter(pkg => 
      pkg.title.includes("باكج اذربيجان") && 
      pkg.title !== "باكج اذربيجان (باكو)" && 
      pkg.title !== "باكج اذربيجان 2"
  ),
  
  // 3. مجموعة جورجيا
  georgiaPackage,
  georgia2Package, 
  georgia3Package,
  
  // 4. مجموعة البوسنة والهرسك
  ...balkanPackages.filter(pkg => pkg.title === "باكج البوسنة والهرسك 1"),
  ...balkanPackages.filter(pkg => pkg.title === "باكج البوسنة والهرسك 2"),
  ...balkanPackages.filter(pkg => pkg.title === "باكج البوسنة 3"),
  
  // 5. مجموعة تايلاند
  ...thaiPackages.filter(pkg => pkg.title === "باكج تايلاند 1"),
  ...thaiPackages.filter(pkg => pkg.title === "باكج تايلاند 2"),
  ...thaiPackages.filter(pkg => pkg.title === "باكج تايلاند 3"),
  
  // 6. مجموعة فيتنام
  ...vietnamPackages.filter(pkg => pkg.title === "فيتنام 1"),
  ...vietnamPackages.filter(pkg => pkg.title === "باكج فيتنام 2"),
  ...vietnamPackages.filter(pkg => pkg.title === "باكج فيتنام 3"),
  
  // 7. مجموعة ماليزيا
  ...malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا 1"),
  ...malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا 2"),
  ...malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا 3"),
  
  // باقي الباقات التي لم يتم تضمينها في المجموعات أعلاه
  ...balkanPackages.filter(pkg => 
      !pkg.title.includes("باكج البوسنة والهرسك") && 
      !pkg.title.includes("باكج البوسنة 3")
  ),
  ...caucasusPackages.filter(pkg => 
      !pkg.title.includes("باكج اذربيجان")
  ),
  ...turkishPackages.filter(pkg => 
      !pkg.title.includes("باكج تركيا (إسطنبول - بورصة)") &&
      !pkg.title.includes("باكج تركيا (اسطنبول)") &&
      !pkg.title.includes("باكج شمال تركيا")
  ),
  ...eastEuropePackages.filter(pkg => !pkg.title.includes("باكج طرابزون")),
  ...asiaPackages,
  ...africaPackages,
  ...europePackages,
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages,
  ...thaiPackages.filter(pkg => 
      !["باكج تايلاند 1", "باكج تايلاند 2", "باكج تايلاند 3"].includes(pkg.title)
  ),
  ...vietnamPackages.filter(pkg => 
      !["فيتنام 1", "باكج فيتنام 2", "باكج فيتنام 3"].includes(pkg.title)
  ),
  ...malaysiaPackages.filter(pkg => 
      !["باكج ماليزيا 1", "باكج ماليزيا 2", "باكج ماليزيا 3"].includes(pkg.title)
  ),
  ...englandScotlandPackages,
  japanPackage,
  koreaPackage,
  singaporePackage,
  chinaPackage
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
