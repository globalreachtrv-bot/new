
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const vietnamPackages: PackageItem[] = [
  {
    id: 1,
    title: "باكج فيتنام",
    duration: "10 أيام",
    price: "7600 ريال",
    image: "/lovable-uploads/ec028f30-10d5-4b62-8969-dd2d127dce50.png",
    destinations: ["هانوي", "خليج هالونغ", "دالات", "مدينة هو شي منه"],
    description: [
      "باكج فيتنام 10 ايام",
      "هانوي – خليج هالونغ – دالات – مدينة هو شي منه",
      "استقبال وتوديع",
      "فندق 4 نجوم",
      "وجبة إفطار لشخصين",
      "جولات سياحية يومية",
      "مرشد سياحي",
      "شامل الضريبة"
    ],
    highlights: ["خليج هالونغ", "المدينة القديمة", "مدرجات الأرز", "الكهوف الطبيعية"]
  },
  {
    id: 2,
    title: "باكج فيتنام",
    duration: "9 أيام",
    price: "6625 ريال",
    image: "/lovable-uploads/4dc1a526-6836-41ce-810c-d4dcc0b2971d.png",
    destinations: ["هانوي", "خليج هالونغ", "دانانغ"],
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
    highlights: ["جسر الأيدي الذهبية", "خليج هالونغ", "المدينة القديمة", "المعابد التاريخية"]
  }
];
