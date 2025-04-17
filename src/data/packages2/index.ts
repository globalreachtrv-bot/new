
import { PackageItem } from "./types";
import { balkanPackages } from "./balkanPackages";
import { caucasusPackages } from "./balkanPackages";
import { turkishPackages } from "./turkishPackages";
import { europePackages } from "./europePackages";
import { ethiopiaPackages } from "./ethiopiaPackages";
import { salalahPackages } from "./salalahPackages";
import { ukrainePackages } from "./ukrainePackages";

// Add Azerbaijan packages
const azerbaijanPackages: PackageItem[] = [
  {
    id: "azerbaijan-package-1",
    title: "Azerbaijan Package",
    titleAr: "باكج اذربيجان",
    duration: "8 Days",
    durationAr: "٨ أيام",
    description: "Explore the beautiful cities of Baku and Gabala with all-inclusive services",
    descriptionAr: "استكشف مدن باكو وجابالا الجميلة مع خدمات شاملة",
    price: "3,662",
    image: "/lovable-uploads/7ce72950-3fbe-41de-bbb1-b8921e779a7e.png",
    includes: [
      "Meet and Greet",
      "Boulevard Marriott Baku Hotel",
      "Qafqaz Riverside Gabala Hotel",
      "Daily Breakfast",
      "Tourist Trips",
      "Tourist Guide",
      "Tax Included"
    ],
    includesAr: [
      "استقبال وتوديع",
      "فندق بوليفارد ماريوت باكو",
      "فندق قافغاز ريفرسايد جابالا",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي",
      "شامل الضريبة"
    ],
    highlights: [
      "Old City of Baku",
      "Flame Towers", 
      "Heydar Aliyev Center",
      "Gabala"
    ],
    highlightsAr: [
      "مدينة باكو القديمة",
      "أبراج اللهب",
      "مركز حيدر علييف",
      "جابالا"
    ],
    destination: "Azerbaijan",
    destinationAr: "أذربيجان"
  },
  {
    id: "azerbaijan-package-2",
    title: "Azerbaijan Short Package",
    titleAr: "باكج اذربيجان",
    duration: "6 Days",
    durationAr: "٦ أيام",
    description: "Experience a shorter but comprehensive tour of Azerbaijan's highlights",
    descriptionAr: "تجربة أقصر ولكن شاملة لأهم معالم أذربيجان",
    price: "3,287",
    image: "/lovable-uploads/4fb63f4b-1c0f-491b-b124-c602c9d50706.png",
    includes: [
      "Meet and Greet",
      "Boulevard Marriott Baku Hotel",
      "Qafqaz Riverside Gabala Hotel",
      "Daily Breakfast",
      "Tourist Trips",
      "Tourist Guide",
      "Tax Included"
    ],
    includesAr: [
      "استقبال وتوديع",
      "فندق بوليفارد ماريوت باكو",
      "فندق قافغاز ريفرسايد جابالا",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي",
      "شامل الضريبة"
    ],
    highlights: [
      "Old City of Baku",
      "Flame Towers", 
      "Heydar Aliyev Center",
      "Gabala"
    ],
    highlightsAr: [
      "مدينة باكو القديمة",
      "أبراج اللهب",
      "مركز حيدر علييف",
      "جابالا"
    ],
    destination: "Azerbaijan",
    destinationAr: "أذربيجان"
  }
];

export const allPackages: PackageItem[] = [
  ...balkanPackages,
  ...caucasusPackages,
  ...turkishPackages,
  ...europePackages,
  ...ethiopiaPackages,
  ...salalahPackages,
  ...ukrainePackages,
  ...azerbaijanPackages
];

// Export package types and utilities
export * from "./types";
export * from "./utils";
