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

// Thailand package card (Arabic details)
const thailandPackage: PackageItem = {
  id: 521,
  title: "باكج تايلاند",
  description: [
    "بانكوك - بوكيت",
    "تفاصيل الباقة",
    "10 ايام",
    "شامل استقبال وتوديع",
    "فندق أفاني سوكومفيت بانكوك",
    "منتجع ديوا بوكيت",
    "فندق دبل تري باي هيلتون",
    "وجبة افطار لشخصين",
    "شامل الطيران الدخلي",
    "شامل الضريبة"
  ],
  price: "7,216 ريال",
  image: "/lovable-uploads/95282fd9-ee52-4b54-b0e2-45eff7686a0b.png",
  destinations: ["بانكوك", "بوكيت"],
  duration: "10 ايام",
  highlights: ["فنادق خمس نجوم", "افطار", "طيران داخلي", "استقبال وتوديع"]
};

// Thailand package 2 (new card)
const thailandPackage2: PackageItem = {
  id: 522,
  title: "باكج تايلاند 2",
  description: [
    "بوكيت - كرابي - بانكوك",
    "تفاصيل الباقة",
    "10 ايام",
    "شامل استقبال وتوديع",
    "منتجع فيلا تانتاوان ريزورت آند سبا",
    "منتجع سنتارا جراند بيتش ريزورت وفيلات كرابي",
    "أفاني+ ريفرسايد بانكوك هوتيل",
    "وجبة افطار لشخصين",
    "شامل الطيران الدخلي",
    "شامل الضريبة"
  ],
  price: "10,862 ريال",
  image: "/lovable-uploads/5f861442-33c1-4c40-9cc3-7d18b08c6d97.png",
  destinations: ["بوكيت", "كرابي", "بانكوك"],
  duration: "10 ايام",
  highlights: ["منتجعات فاخرة", "افطار", "طيران داخلي", "استقبال وتوديع"]
};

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

// Define the order of packages as requested by the user
const malaysiaPackage: PackageItem = {
  id: 523,
  title: "باكج ماليزيا",
  description: [
    "سلانغور - بينانغ - كوالالمبور",
    "11 أيام",
    "شامل استقبال وتوديع",
    "فندق ومنتجع صنواي",
    "منتجع باركرويال بينانغ",
    "فندق W كوالالمبور",
    "وجبة فطور يومية",
    "شامل الطيران الدخلي",
    "شامل الاستقبال والتوصيل",
    "شامل الضريبة"
  ],
  price: "10,580 ريال",
  image: "/lovable-uploads/6fff2cc8-c6c8-4120-89ae-d6be40491cb4.png",
  destinations: ["سلانغور", "بينانغ", "كوالالمبور"],
  duration: "11 أيام",
  highlights: [
    "فنادق ومنتجعات فاخرة",
    "إفطار يومي",
    "طيران داخلي",
    "استقبال وتوصيل"
  ]
};

// بطاقة باكج بولندا الجديدة
const polandPackage: PackageItem = {
  id: 525,
  title: "باكج بولندا",
  description: [
    "كاركوف - زوكوباني",
    "10 أيام",
    "سيارة",
    "فندق Metropolo By Golden Tulip",
    "فندق Osada Harenda اكواخ",
    "افطار لشخصين",
    "شامل الضريبة"
  ],
  price: "6,800 ريال",
  image: "/lovable-uploads/c78e91c0-d73e-450b-8e9e-607aea1ea03a.png",
  destinations: ["كاركوف", "زوكوباني"],
  duration: "10 أيام",
  highlights: [
    "سيارة خاصة",
    "إقامة في فندق ومتروبولوا وأكواخ هارندا",
    "افطار يومي"
  ]
};

// بطاقة باكج تركيا - طربزون الجديدة
const trabzonTurkeyPackage: PackageItem = {
  id: 524,
  title: "باكج تركيا - طربزون",
  description: [
    "10 أيام",
    "سيارة",
    "فندق دبل تري من هيلتون",
    "افطار لشخصين",
    "شامل الضريبة"
  ],
  price: "6,400 ريال",
  image: "/lovable-uploads/938a5f86-e9b4-4c17-80ae-c4ba11b5d518.png",
  destinations: ["طربزون"],
  duration: "10 أيام",
  highlights: [
    "سيارة خاصة",
    "إقامة في دبل تري هيلتون",
    "افطار يومي"
  ]
};

// بطاقة باكج اذربيجان الجديدة
const azerbaijanPackage: PackageItem = {
  id: 526,
  title: "باكج اذربيجان",
  description: [
    "تفاصيل الباقة",
    "8 أيام",
    "شامل استقبال وتوديع",
    "فندق بوليفارد ماريوت باكو",
    "فندق قافغاز ريفرسايد جابالا",
    "وجبة فطور يومية",
    "جولات سياحية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "3,862 ريال",
  image: "/lovable-uploads/f6e09b3a-f191-44ad-b3a0-1ad7df952e2e.png",
  destinations: ["باكو", "جابالا"],
  duration: "8 أيام",
  highlights: [
    "فنادق مميزة",
    "جولات سياحية يومية",
    "مرشد سياحي",
    "شامل استقبال وتوديع"
  ]
};

// بطاقة باكج اذربيجان (6 أيام) الجديدة
const azerbaijanPackageShort: PackageItem = {
  id: 527,
  title: "باكج اذربيجان",
  description: [
    "تفاصيل الباقة",
    "6 أيام",
    "شامل استقبال وتوديع",
    "فندق بوليفارد ماريوت باكو",
    "فندق قافغاز ريفرسايد جابالا",
    "وجبة فطور يومية",
    "جولات سياحية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "3,287 ريال",
  image: "/lovable-uploads/2eaea91a-53bb-470e-81cd-7fdf1d352304.png",
  destinations: ["باكو", "جابالا"],
  duration: "6 أيام",
  highlights: [
    "فنادق مميزة",
    "جولات سياحية يومية",
    "مرشد سياحي",
    "شامل استقبال وتوديع"
  ]
};

// بطاقة باكج روسيا الجديدة
const russianPackage: PackageItem = {
  id: 528,
  title: "باكج روسيا",
  description: [
    "10 أيام",
    "استقبال و توصيل",
    "فندق ميركيور أربات موسكفا موسكو",
    "Hotel Liga St. Petersburg",
    "افطار لشخصين",
    "تذاكر قطار ذهاب وعودة"
  ],
  price: "8600 ريال",
  image: "/lovable-uploads/6cb6c882-d434-476e-8087-4d9aa0a36e9e.png",
  destinations: ["موسكو", "سانت بطرسبرغ"],
  duration: "10 أيام",
  highlights: [
    "استقبال و توصيل",
    "فنادق 5 نجوم",
    "افطار يومي",
    "تذاكر قطار"
  ]
};

export const packagesData: PackageItem[] = [
  thailandPackage2, // Thailand package 2 first (new)
  thailandPackage,  // Existing Thailand package
  malaysiaPackage,  // باكج ماليزيا الجديدة مباشرة بعد باقات تايلاند
  trabzonTurkeyPackage, // بطاقة طربزون الجديدة هنا مباشرة بعد ماليزيا
  polandPackage, // باكج بولندا الجديد هنا مباشرة بعد طربزون
  azerbaijanPackageShort, // بطاقة اذربيجان الجديدة (6 أيام)
  azerbaijanPackage, // بطاقة اذربيجان السابقة (8 أيام)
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
  ukrainePackages
};
