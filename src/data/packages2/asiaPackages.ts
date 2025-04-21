
// Note: Only the chinaPackage is updated here with the new image.

import { PackageItem } from "./types";

// Existing packages
export const sriLankaPackage: PackageItem = {
  id: 501,
  title: "باكج سريلانكا",
  description: [
    "كولومبو - كاندي - بنتوتة",
    "10 أيام",
    "شامل استقبال وتوديع",
    "فنادق 4-5 نجوم",
    "جولات يومية خاصة",
    "وجبة افطار يومية",
    "شامل الضريبة"
  ],
  price: "7,300 ريال",
  image: "/lovable-uploads/eb25219f-8d69-4f8a-88eb-5f4cddf53d34.png",
  destinations: ["كولومبو", "كاندي", "بنتوتة"],
  duration: "10 أيام",
  highlights: [
    "الإقامة في فنادق 4 و 5 نجوم",
    "جولات يومية خاصة",
    "إفطار يومي"
  ],
};

export const indiaPackage: PackageItem = {
  id: 502,
  title: "باكج الهند",
  description: [
    "نيودلهي - أغرا - جايبور",
    "8 أيام",
    "شامل استقبال وتوديع",
    "فنادق 4 نجوم",
    "جولات سياحية",
    "وجبة افطار يومية",
    "شامل الضريبة"
  ],
  price: "5,500 ريال",
  image: "/lovable-uploads/3ae26d5b-0a4b-4110-b167-4c27e79b72a2.png",
  destinations: ["نيودلهي", "أغرا", "جايبور"],
  duration: "8 أيام",
  highlights: [
    "زيارة تـاج محل",
    "الإقامة بفنادق راقية",
    "جولات سياحية مميزة"
  ],
};

export const kyrgyzstanPackage: PackageItem = {
  id: 503,
  title: "باكج قيرغيزستان",
  description: [
    "بيشكيك - إيسيك كول",
    "7 أيام",
    "استقبال وتوديع",
    "فنادق 4 نجوم",
    "جولات سياحية",
    "وجبة افطار يومية",
    "شامل الضريبة"
  ],
  price: "6,200 ريال",
  image: "/lovable-uploads/b8109dc8-e138-4d0c-a26b-da014edcaaad.png",
  destinations: ["بيشكيك", "إيسيك كول"],
  duration: "7 أيام",
  highlights: [
    "بحيرة إيسيك كول",
    "الإقامة بفنادق راقية",
    "جولات سياحية"
  ]
};

// Existing Vietnam package (leave as-is)
export const vietnamPackage1: PackageItem = {
  id: 504,
  title: "باكج فيتنام",
  description: [
    "هانوي – خليج هالونغ – دالات – مدينة هو شي منه",
    "10 أيام",
    "استقبال وتوديع",
    "فندق 4 نجوم",
    "وجبة إفطار لشخصين",
    "جولات سياحية يومية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "7,600 ريال",
  image: "/lovable-uploads/ec028f30-10d5-4b62-8969-dd2d127dce50.png",
  destinations: ["هانوي", "خليج هالونغ", "دالات", "مدينة هو شي منه"],
  duration: "10 أيام",
  highlights: ["خليج هالونغ", "المدينة القديمة", "مدرجات الأرز", "الكهوف الطبيعية"]
};

// NEW Vietnam package (as per user request)
export const vietnamPackage2: PackageItem = {
  id: 529,
  title: "باكج فيتنام 2",
  description: [
    "هانوي – خليج هالونغ – سابا – نينه بينه – هانوي",
    "7 أيام",
    "استقبال وتوديع",
    "فندق 4 نجوم",
    "وجبة إفطار لشخصين",
    "جولات سياحية يومية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "5,600 ريال",
  image: "/lovable-uploads/a9748b2c-fb86-4672-a670-00a064d556d1.png",
  destinations: ["هانوي", "خليج هالونغ", "سابا", "نينه بينه"],
  duration: "7 أيام",
  highlights: [
    "خليج هالونغ",
    "سابا المدهشة",
    "حقول الأرز في نينه بينه",
    "جولات يومية"
  ]
};

// NEW Vietnam 3 package
export const vietnamPackage3: PackageItem = {
  id: 550,
  title: "باكج فيتنام 3",
  description: [
    "هانوي - خليج هالونغ - دانانغ - هانوي",
    "9 أيام",
    "استقبال وتوديع",
    "فندق 4 نجوم",
    "وجبة إفطار لشخصين",
    "جولات سياحية يومية",
    "مرشد سياحي",
    "شامل الضريبة"
  ],
  price: "6,825 ريال",
  image: "/lovable-uploads/f2fbb3c8-24a3-4be9-a0f5-b62ad602ae5a.png",
  destinations: ["هانوي", "خليج هالونغ", "دانانغ"],
  duration: "9 أيام",
  highlights: [
    "جسر التنين في دانانغ",
    "خليج هالونغ",
    "جولات مميزة",
    "الإقامة بفنادق راقية"
  ]
};

export const philippinesPackage: PackageItem = {
  id: 505,
  title: "باكج الفلبين",
  description: [
    "مانيلا - بوراكاي",
    "8 أيام",
    "استقبال وتوديع",
    "فنادق 4 نجوم",
    "رحلات بحرية",
    "وجبة افطار يومية",
    "شامل الضريبة"
  ],
  price: "6,400 ريال",
  image: "/lovable-uploads/b1444796-9bb5-4d6a-994f-2535bec380a8.png",
  destinations: ["مانيلا", "بوراكاي"],
  duration: "8 أيام",
  highlights: [
    "الإقامة في بوراكاي",
    "رحلات بحرية",
    "فنادق 4 نجوم"
  ]
};

export const chinaPackage: PackageItem = {
  id: 506,
  title: "باكج الصين",
  description: [
    "بكين - شنغهاي",
    "10 أيام",
    "استقبال وتوديع",
    "فنادق 5 نجوم",
    "جولات سياحية",
    "وجبة افطار يومية",
    "شامل الضريبة"
  ],
  price: "8,500 ريال",
  image: "/lovable-uploads/6fc3ed11-ce60-4d97-9473-c4bd1de4b606.png", // Updated image path
  destinations: ["بكين", "شنغهاي"],
  duration: "10 أيام",
  highlights: [
    "سور الصين العظيم",
    "المدينة المحرمة",
    "فنادق 5 نجوم"
  ]
};

export const uzbekistanPackage: PackageItem = {
  id: 507,
  title: "باكج أوزبكستان",
  description: [
    "طشقند - سمرقند - بخارى",
    "8 أيام",
    "استقبال وتوديع",
    "فنادق 4 نجوم",
    "جولات سياحية",
    "وجبة افطار يومية",
    "شامل الضريبة"
  ],
  price: "6,800 ريال",
  image: "/lovable-uploads/d1d1d1d1-d1d1-d1d1-d1d1-d1d1d1d1d1d1.png",
  destinations: ["طشقند", "سمرقند", "بخارى"],
  duration: "8 أيام",
  highlights: [
    "طريق الحرير",
    "العمارة الإسلامية",
    "المدن التاريخية"
  ]
};

export const koreaPackage: PackageItem = {
  id: 508,
  title: "باكج كوريا",
  description: [
    "سيول - بوسان",
    "9 أيام",
    "استقبال وتوديع",
    "فنادق 4 نجوم",
    "جولات سياحية",
    "وجبة افطار يومية",
    "شامل الضريبة"
  ],
  price: "7,900 ريال",
  image: "/lovable-uploads/e1e1e1e1-e1e1-e1e1-e1e1-e1e1e1e1e1e1.png",
  destinations: ["سيول", "بوسان"],
  duration: "9 أيام",
  highlights: [
    "قصر جيونج بوك",
    "برج نامسان",
    "شاطئ هيونداي"
  ]
};

export const japanPackage: PackageItem = {
  id: 509,
  title: "باكج اليابان",
  description: [
    "طوكيو - كيوتو - أوساكا",
    "10 أيام",
    "استقبال وتوديع",
    "فنادق 4 نجوم",
    "جولات سياحية",
    "وجبة افطار يومية",
    "شامل الضريبة"
  ],
  price: "9,800 ريال",
  image: "/lovable-uploads/f1f1f1f1-f1f1-f1f1-f1f1-f1f1f1f1f1f1.png",
  destinations: ["طوكيو", "كيوتو", "أوساكا"],
  duration: "10 أيام",
  highlights: [
    "جبل فوجي",
    "معابد كيوتو",
    "قلعة أوساكا"
  ]
};

export const vietnamPackages = [vietnamPackage1, vietnamPackage2, vietnamPackage3];

export const asiaPackages = [
  sriLankaPackage,
  indiaPackage,
  kyrgyzstanPackage,
  ...vietnamPackages,
  philippinesPackage,
  chinaPackage,
  uzbekistanPackage,
  koreaPackage,
  japanPackage
];
