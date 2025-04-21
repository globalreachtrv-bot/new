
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

// Find the Cyprus package in europePackages and ensure the image path is correct
const updatedEuropePackages = europePackages.map(pkg => {
  if (pkg.title.includes("قبرص") || pkg.title.toLowerCase().includes("cyprus")) {
    return {
      ...pkg,
      image: "/lovable-uploads/4b562752-f179-435a-9bc8-7399a5adcc73.png"
    };
  }
  return pkg;
});

// Organize packages data in the order specified by the user
export const packagesData: PackageItem[] = [
  ...thaiPackages, // Thailand packages
  ...malaysiaPackages, // Malaysia package
  ...eastEuropePackages, // Trabzon, Poland and Russia packages
  ...azerbaijanPackages, // Azerbaijan packages (short and regular)
  
  // First row: Turkey packages
  turkishPackages[0], // باكج تركيا (إسطنبول - بورصة)
  turkishPackages[1], // باكج شمال تركيا
  europePackages[7], // باكج تركيا (اسطنبول)
  
  // Second row: Bosnia and Azerbaijan packages
  balkanPackages[0], // باكج البوسنة والهرسك
  caucasusPackages[0], // باكج أذربيجان
  europePackages[9], // باكج اذربيجان (باكو)
  
  // Third row: Georgia and Armenia packages
  caucasusPackages[1], // باكج جورجيا القصيرة
  caucasusPackages[2], // باكج جورجيا الشاملة
  caucasusPackages[3], // باكج أرمينيا
  
  // Fourth row: America and Greece packages
  europePackages[1], // باكج امريكا
  europePackages[2], // باكج نيويورك امريكا
  africaPackages[3], // باكج اليونان
  
  // Fifth row: Africa safari packages
  africaPackages[4], // باكج جنوب افريقيا
  europePackages[6], // باكج كينيا سفاري
  europePackages[5], // باكج تنزانيا سفاري
  
  // Sixth row: North Africa packages
  africaPackages[0], // باكج المغرب
  africaPackages[1], // باكج تونس
  africaPackages[2], // باكج الجزائر
  
  // Remaining packages
  europePackages[0], // باكج قبرص
  europePackages[3], // باكج اسبانيا
  europePackages[4], // باكج إيطاليا
  europePackages[8], // باكج ايطاليا (ميلانو)
  balkanPackages[1], // باكج البانيا
  balkanPackages[2], // باكج صربيا
  asiaPackages[0], // باكج سريلانكا
  asiaPackages[1], // باكج الهند
  asiaPackages[2], // باكج قيرغيزستان
  asiaPackages[3], // باكج الفلبين
  asiaPackages[4], // باكج فيتنام
  asiaPackages[5], // باكج الصين
  asiaPackages[6], // باكج أوزبكستان
  asiaPackages[7], // باكج كوريا
  asiaPackages[8], // باكج اليابان
  ...ethiopiaPackages, // باكج اثيوبيا
  ...salalahPackages, // باكج صلالة
  ...ukrainePackages // باكج اوكرنيا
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
