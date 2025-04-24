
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

// ترتيب خاص حسب طلبك لصفحة الباقات
export const packagesData: PackageItem[] = [
  ...thaiPackages, // Group all Thailand packages together
  // ١ - باكج تركيا - طربزون (eastEuropePackages[0])
  eastEuropePackages[0],
  // ٢ - باكج تركيا (إسطنبول - بورصة) (turkishPackages[0])
  turkishPackages[0],
  // ٣ - باكج شمال تركيا (turkishPackages[1])
  turkishPackages[1],
  // ٤ - باكج تركيا (اسطنبول) (europePackages[7])
  europePackages[7],
  // ٥ - باكج اذربيجان (caucasusPackages[0])
  caucasusPackages[0],
  // ٦ - باكج اذربيجان (من azerbaijanPackages[0])
  azerbaijanPackages[0],
  // ٧ - باكج اذربيجان (باكو) (europePackages[9])
  europePackages[9],
  // ٨ - باكج البوسنة والهرسك (balkanPackages[0])
  balkanPackages[0],
  // ٩ - باكج جورجيا القصيرة (caucasusPackages[1])
  caucasusPackages[1],
  // ١٠ - باكج جورجيا الشاملة (caucasusPackages[2])
  caucasusPackages[2],
  // ١١ - باكج أرمينيا (caucasusPackages[3])
  caucasusPackages[3],
  // ١٢ - باكج صربيا (balkanPackages[2])
  balkanPackages[2],
  // ١٣ - باكج البانيا (balkanPackages[1])
  balkanPackages[1],
  // ١٤ - باكج قبرص (europePackages[0])
  europePackages[0],
  // ١٥ - باكج اليونان (africaPackages[3])
  africaPackages[3],
  // الباقات المتبقية بنفس الترتيب السابق (مع تجنب تكرار الباقات في الأعلى)
  ...malaysiaPackages,
  ...eastEuropePackages.filter((_, i) => i !== 0), // تجنب تكرار طربزون
  ...azerbaijanPackages.slice(1), // تجنب تكرار باكج اذربيجان الأول
  // ...turkishPackages, // تم اختيار ما نحتاجه أعلاه
  // ...balkanPackages,
  // ...caucasusPackages,
  ...asiaPackages,
  ...africaPackages.filter((_, i) => i !== 3), // تجنب تكرار اليونان
  ...europePackages.filter((_, i) => ![0,7,9].includes(i)), // تجنب تكرار قبرص واسطنبول واذربيجان (باكو)
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages,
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
  azerbaijanPackages
};
