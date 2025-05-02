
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
import { singaporePackage, combinedMalaysiaSingaporePackage } from "./packages/singapore";
import { chinaPackage } from "./packages/china";
import { philippinesPackage } from "./packages/philippines";
import { kyrgyzstanPackage } from "./packages/kyrgyzstan";
import { uzbekistanPackage } from "./packages/uzbekistan";

// المساعدة في إزالة التكرار من مصفوفات البطاقات
const removeDuplicates = (packages: PackageItem[]): PackageItem[] => {
  const seen = new Set();
  return packages.filter(pkg => {
    const duplicate = seen.has(pkg.id);
    seen.add(pkg.id);
    return !duplicate;
  });
};

// تنظيم الباقات حسب البلد/المنطقة (مع إزالة التكرار)
export const packagesData: PackageItem[] = removeDuplicates([
  // ===== مجموعة الوجهات المميزة =====
  // نضع الباقات المهمة في المقدمة
  ...europePackages.filter(pkg => pkg.title === "باكج اليونان"),
  ...europePackages.filter(pkg => pkg.title.includes("باكج امريكا") || pkg.title.includes("باكج نيويورك")),
  ...balkanPackages.filter(pkg => pkg.title.includes("باكج البوسنة")),
  
  // ===== مجموعة تركيا =====
  // باقات إسطنبول
  ...turkishPackages.filter(pkg => pkg.title === "باكج تركيا (إسطنبول - بورصة)"),
  ...turkishPackages.filter(pkg => pkg.title === "باكج تركيا (اسطنبول)"),
  ...turkishPackages.filter(pkg => 
    pkg.title.includes("باكج تركيا") && 
    pkg.title !== "باكج تركيا (إسطنبول - بورصة)" && 
    pkg.title !== "باكج تركيا (اسطنبول)"
  ),
  
  // باقات طرابزون وشمال تركيا
  ...eastEuropePackages.filter(pkg => pkg.title.includes("باكج طرابزون")),
  ...turkishPackages.filter(pkg => pkg.title.includes("باكج شمال تركيا")),
  
  // باقي باقات تركيا
  ...turkishPackages.filter(pkg => 
    !pkg.title.includes("باكج تركيا (إسطنبول - بورصة)") &&
    !pkg.title.includes("باكج تركيا (اسطنبول)") &&
    !pkg.title.includes("باكج شمال تركيا")
  ),
  
  // ===== مجموعة أذربيجان =====
  ...caucasusPackages.filter(pkg => pkg.title === "باكج اذربيجان (باكو)"),
  ...caucasusPackages.filter(pkg => pkg.title === "باكج اذربيجان 2"),
  ...caucasusPackages.filter(pkg => 
    pkg.title.includes("باكج اذربيجان") && 
    pkg.title !== "باكج اذربيجان (باكو)" && 
    pkg.title !== "باكج اذربيجان 2"
  ),
  
  // ===== مجموعة جورجيا =====
  georgiaPackage,
  georgia2Package, 
  georgia3Package,
  
  // ===== مجموعة البوسنة والهرسك =====
  ...balkanPackages.filter(pkg => pkg.title === "باكج البوسنة والهرسك 1"),
  ...balkanPackages.filter(pkg => pkg.title === "باكج البوسنة والهرسك 2"),
  ...balkanPackages.filter(pkg => pkg.title === "باكج البوسنة 3"),
  
  // ===== مجموعة تايلاند =====
  ...thaiPackages.filter(pkg => pkg.title === "باكج تايلاند 1"),
  ...thaiPackages.filter(pkg => pkg.title === "باكج تايلاند 2"),
  ...thaiPackages.filter(pkg => pkg.title === "باكج تايلاند 3"),
  ...thaiPackages.filter(pkg => 
    !["باكج تايلاند 1", "باكج تايلاند 2", "باكج تايلاند 3"].includes(pkg.title)
  ),
  
  // ===== مجموعة فيتنام =====
  ...vietnamPackages.filter(pkg => pkg.title === "فيتنام 1"),
  ...vietnamPackages.filter(pkg => pkg.title === "باكج فيتنام 2"),
  ...vietnamPackages.filter(pkg => pkg.title === "باكج فيتنام 3"),
  ...vietnamPackages.filter(pkg => 
    !["فيتنام 1", "باكج فيتنام 2", "باكج فيتنام 3"].includes(pkg.title)
  ),
  
  // ===== مجموعة ماليزيا وسنغافورة =====
  ...malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا 1"),
  ...malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا 2"),
  ...malaysiaPackages.filter(pkg => pkg.title === "باكج ماليزيا 3"),
  combinedMalaysiaSingaporePackage,  // إضافة باقة ماليزيا وسنغافورة المشتركة
  ...malaysiaPackages.filter(pkg => 
    !["باكج ماليزيا 1", "باكج ماليزيا 2", "باكج ماليزيا 3", "باكج ماليزيا و سنغفورة"].includes(pkg.title)
  ),
  
  // ===== مجموعة سنغافورة =====
  singaporePackage,
  
  // ===== مجموعة اليابان وكوريا =====
  japanPackage,
  koreaPackage,
  
  // ===== مجموعة الصين =====
  chinaPackage,
  
  // ===== مجموعة الفلبين =====
  philippinesPackage,
  
  // ===== مجموعة آسيا الوسطى =====
  kyrgyzstanPackage,
  uzbekistanPackage,
  
  // ===== مجموعة أوروبا الشرقية والقوقاز =====
  ...caucasusPackages.filter(pkg => 
    !pkg.title.includes("باكج اذربيجان")
  ),
  ...eastEuropePackages.filter(pkg => !pkg.title.includes("باكج طرابزون")),
  
  // ===== مجموعة أوروبا الغربية =====
  ...englandScotlandPackages,
  ...europePackages.filter(pkg => !pkg.title.includes("باكج اليونان")),
  
  // ===== مجموعة البلقان الأخرى =====
  ...balkanPackages.filter(pkg => 
    !pkg.title.includes("باكج البوسنة والهرسك") && 
    !pkg.title.includes("باكج البوسنة 3")
  ),
  
  // ===== مجموعة أوكرانيا =====
  ...ukrainePackages,
  
  // ===== مجموعة إثيوبيا وأفريقيا =====
  ...ethiopiaPackages,
  ...africaPackages,
  
  // ===== مجموعة صلالة وعمان =====
  ...salalahPackages,
  
  // ===== باقي دول آسيا =====
  ...asiaPackages
]);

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
  combinedMalaysiaSingaporePackage,
  chinaPackage,
  philippinesPackage,
  kyrgyzstanPackage,
  uzbekistanPackage,
  georgiaPackage,
  georgia2Package,
  georgia3Package
};
