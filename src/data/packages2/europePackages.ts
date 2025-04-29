import { PackageItem } from "./types";
import { englandScotlandPackages } from "./packages/england-scotland";

export const europePackages: PackageItem[] = [
  ...englandScotlandPackages,
  {
    id: 1,
    title: "باكج قبرص",
    duration: "8 أيام / 7 ليالي",
    image: "/lovable-uploads/4b562752-f179-435a-9bc8-7399a5adcc73.png",
    price: "5,500 ريال",
    destinations: ["قبرص"],
    description: [
      "8 أيام / 7 ليالي",
      "فندق 4 نجوم في نيقوسيا",
      "استقبال وتوديع من وإلى المطار",
      "إفطار يومي",
      "جولة سياحية في نيقوسيا ولارنكا",
      "زيارة لشواطئ أيا نابا الشهيرة",
      "سيارة مع سائق للتنقلات"
    ],
    highlights: ["نيقوسيا", "لارنكا", "أيا نابا", "ليماسول"]
  },
  {
    id: 2,
    title: "باكج امريكا",
    duration: "15 يوم",
    image: "/lovable-uploads/d5b73da9-5c9f-44e8-b05e-d2e1d130f972.png",
    price: "13,800 ريال",
    destinations: ["نيويورك", "اورلاندو", "ميامي"],
    description: [
      "15 يوم",
      "شامل استقبال وتوديع",
      "فندق نيويورك 4 ليالي",
      "فندق أورلاندو 4 ليالي",
      "فندق ميامي 4 ليالي",
      "فندق نيويورك 2 ليالي",
      "افطار لشخصين",
      "طيران داخلي من نيويورك إلى أورلاندو",
      "طيران داخلي من ميامي إلى نيويورك",
      "قطار داخلي من أولاندو إلى ميامي"
    ],
    highlights: ["تمثال الحرية", "ديزني وورلد", "شواطئ ميامي", "مانهاتن"]
  },
  {
    id: 3,
    title: "باكج نيويورك امريكا",
    duration: "8 أيام",
    image: "/lovable-uploads/d73ef5cb-6531-46f6-a5e4-724f62bc230b.png",
    price: "6,200 ريال",
    destinations: ["نيويورك"],
    description: [
      "8 أيام",
      "شامل استقبال وتوديع",
      "فندق نيويورك",
      "افطار لشخصين"
    ],
    highlights: ["تمثال الحرية", "مانهاتن", "سنترال بارك", "برودواي"]
  },
  {
    id: 4,
    title: "باكج اسبانيا",
    duration: "5 أيام",
    image: "/lovable-uploads/2f2ea3ef-7489-4a45-9d7d-c908dc6daa51.png",
    price: "4,630 ريال",
    destinations: ["برشلونة"],
    description: [
      "5 أيام",
      "شامل استقبال وتوديع",
      "فندق أوليفيا بلازا",
      "افطار لشخصين"
    ],
    highlights: ["ساغرادا فاميليا", "بارك غويل", "لا رامبلا", "الحي القوطي"]
  },
  {
    id: 5,
    title: "باكج إيطاليا",
    duration: "5 أيام",
    image: "/lovable-uploads/ef50d0d2-6746-4670-aa16-291a6a608e80.png",
    price: "3,880 ريال",
    destinations: ["روما"],
    description: [
      "5 أيام",
      "شامل استقبال وتوديع",
      "فندق ميركيور روما كورسو تريستي",
      "افطار لشخصين"
    ],
    highlights: ["الكولوسيوم", "الفاتيكان", "نافورة تريفي", "المدرج الروماني"]
  },
  {
    id: 6,
    title: "باكج تنزانيا سفاري",
    duration: "5 أيام",
    image: "/lovable-uploads/7bfb4eb9-9539-4724-a2de-f559a45cdf4b.png",
    price: "6,641 ريال",
    destinations: ["أروشا", "تارانجير", "سيرينغيتي", "نغورونغورو"],
    description: [
      "5 أيام",
      "شامل استقبال وتوديع",
      "فندق Outpost Lodge",
      "فندق Njia Panda Tented Lodge",
      "مخيم Tukaone Weavers Camp",
      "مخيم Njia Panda Tented Lodge",
      "شامل جميع الوجبات"
    ],
    highlights: ["رحلات سفاري", "مشاهدة الحيوانات البرية", "فوهة نغورونغورو", "حديقة سيرينغيتي الوطنية"]
  },
  {
    id: 7,
    title: "باكج كينيا سفاري",
    duration: "5 أيام",
    image: "/lovable-uploads/05bce617-9da7-4a82-811b-05f47a1abb9b.png",
    price: "6,940 ريال",
    destinations: ["نيروبي", "محمية ماساي مارا", "بحيرة ناكورو", "بحيرة نيفاشا"],
    description: [
      "5 أيام",
      "شامل استقبال وتوديع",
      "مخيم Sentrim Mara Camp",
      "فندق Sarova Woodlands Hotel & Spa",
      "مخيم Naivasha Kongoni Lodge",
      "شامل جميع الوجبات"
    ],
    highlights: ["رحلات سفاري", "قبائل الماساي", "الحياة البرية", "البحيرات الأفريقية"]
  },
  {
    id: 8,
    title: "باكج تركيا (اسطنبول)",
    duration: "5 أيام",
    image: "/lovable-uploads/6db1617b-d728-44e8-8511-71aca3a47b3e.png",
    price: "4,845 ريال",
    destinations: ["اسطنبول"],
    description: [
      "5 أيام",
      "شامل استقبال وتوديع",
      "فندق نوفوتيل إسطنبول البوسفور",
      "وجبة فطور يومية",
      "شامل الضريبة"
    ],
    highlights: ["آيا صوفيا", "القصر العثماني", "البوسفور", "السوق المسقوف"]
  },
  {
    id: 9,
    title: "باكج ايطاليا (ميلانو)",
    duration: "5 أيام",
    image: "/lovable-uploads/34a91595-5965-49f6-8bfb-07a84278af17.png",
    price: "3,334 ريال",
    destinations: ["ميلانو"],
    description: [
      "5 أيام",
      "شامل استقبال وتوديع",
      "فندق بيرنا",
      "افطار لشخصين",
      "شامل الضريبة"
    ],
    highlights: ["كاتدرائية ميلانو", "معرض فيتوريو إيمانويل", "قلعة سفورزا", "مسرح لا سكالا"]
  },
  {
    id: 10,
    title: "باكج اذربيجان (باكو)",
    duration: "5 أيام",
    image: "/lovable-uploads/7e1b9e3b-47ea-46c4-974e-a6a91b324087.png",
    price: "1650 ريال",
    destinations: ["باكو"],
    description: [
      "5 أيام",
      "شامل استقبال وتوديع",
      "فندق Austin Hotel",
      "افطار لشخصين",
      "شامل الضريبة"
    ],
    highlights: ["مدينة باكو القديمة", "أبراج اللهب", "مركز حيدر علييف", "نافورة باكو الموسيقية"]
  }
];
