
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
import { dubaiPackages } from "./dubaiPackages";
import { tanzaniaPackages } from "./tanzaniaPackages";
import { kenyaPackages } from "./kenyaPackages";
import { cyprusPackages } from "./cyprusPackages";
import { americaPackages } from "./americaPackages";

// Define the order of packages as requested by the user
export const packagesData: PackageItem[] = [
  // First row: Turkey and Bosnia packages
  ...turkishPackages,
  balkanPackages[0], // باكج البوسنة والهرسك
  
  // Second row: Azerbaijan and Georgia packages
  caucasusPackages[0], // باكج أذربيجان
  caucasusPackages[1], // باكج جورجيا القصيرة
  caucasusPackages[2], // باكج جورجيا الشاملة
  
  // Third row: Armenia, Albania, Serbia packages
  caucasusPackages[3], // باكج أرمينيا
  balkanPackages[1], // باكج البانيا
  balkanPackages[2], // باكج صربيا
  
  // Fourth row: Sri Lanka, India, Kyrgyzstan packages
  asiaPackages[0], // باكج سريلانكا
  asiaPackages[1], // باكج الهند
  asiaPackages[2], // باكج قيرغيزستان
  
  // Fifth row: Philippines, Vietnam, China packages
  asiaPackages[3], // باكج الفلبين
  asiaPackages[4], // باكج فيتنام
  asiaPackages[5], // باكج الصين
  
  // Sixth row: Morocco, Tunisia, Algeria packages
  africaPackages[0], // باكج المغرب
  africaPackages[1], // باكج تونس
  africaPackages[2], // باكج الجزائر
  
  // Additional packages
  ...europePackages,
  africaPackages[3], // باكج اليونان
  africaPackages[4], // باكج جنوب افريقيا
  asiaPackages[6], // باكج أوزبكستان
  asiaPackages[7], // باكج كوريا
  asiaPackages[8], // باكج اليابان
  ...ethiopiaPackages, // باكج اثيوبيا
  ...salalahPackages, // باكج صلالة
  ...ukrainePackages, // باكج اوكرنيا
  ...dubaiPackages, // باكج دبي
  ...tanzaniaPackages, // باكج تنزانيا
  ...kenyaPackages, // باكج كينيا
  ...cyprusPackages, // باكج قبرص
  ...americaPackages, // باكج امريكا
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
  dubaiPackages,
  tanzaniaPackages,
  kenyaPackages,
  cyprusPackages,
  americaPackages
};
