
import { PackageItem } from "./types";

// Helper to generate IDs
let nextId = 1;
const getId = () => nextId++;

const createPackage = (
  title: string,
  description: string[],
  price: string,
  image: string,
  destinations: string[],
  duration: string,
  highlights: string[]
): PackageItem => ({
  id: getId(),
  title,
  description,
  price,
  image,
  destinations,
  duration,
  highlights
});

// Reset ID counter for packages
nextId = 1;

export const asiaPackages: PackageItem[] = [
  createPackage(
    "باكج الصين",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "11640 ريال",
    "/lovable-uploads/china.png",
    ["بكين"],
    "7 أيام",
    ["سور الصين العظيم", "المدينة المحرمة", "ساحة تيانانمين"]
  ),
  createPackage(
    "باكج قيرغيزستان",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "5750 ريال",
    "/lovable-uploads/kyrgyzstan.png",
    ["بيشكيك"],
    "7 أيام",
    ["بحيرة إيسيك كول", "وادي ألاتشا", "برج بورانا"]
  ),
  createPackage(
    "باكج سريلانكا",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "4900 ريال",
    "/lovable-uploads/sri-lanka.png",
    ["كولومبو"],
    "7 أيام",
    ["معبد سري دالادا ماليغاوا", "حديقة حيوان دهيوالا", "جبل لافينيا"]
  ),
  createPackage(
    "باكج الهند",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "5760 ريال",
    "/lovable-uploads/india.png",
    ["نيودلهي"],
    "7 أيام",
    ["تاج محل", "قلعة أغرا", "بوابة الهند"]
  ),
  createPackage(
    "باكج فيتنام",
    [
      "7 أيام",
      "شامل تذاكر الطيران",
      "فندق 4 نجوم",
      "وجبة فطور يومية",
      "جولات سياحية",
      "مرشد سياحي"
    ],
    "6699 ريال",
    "/lovable-uploads/vietnam.png",
    ["هانوي"],
    "7 أيام",
    ["خليج ها لونج", "معبد الأدب", "بحيرة هوان كيم"]
  )
];
