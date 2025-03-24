
import { FeaturedHotel } from "@/types/featuredHotel";

export const getBusinessDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "dubai-4",
    title: "Dusit Thani Dubai",
    description: isEnglish 
      ? "Luxurious Thai-inspired hotel located in the heart of Dubai's financial district"
      : "فندق فاخر مستوحى من الطراز التايلاندي يقع في قلب الحي المالي بدبي",
    image: "/lovable-uploads/87d90ed3-6ab2-47c2-bbda-d97cfdc72f16.png",
    price: isEnglish ? "From $220/night" : "من ٢٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Thai-inspired Decor", "Rooftop Pool", "Luxury Spa", "Business District"]
      : ["ديكور مستوحى من تايلاند", "مسبح على السطح", "سبا فاخر", "منطقة الأعمال"],
  },
  {
    id: "dubai-5",
    title: "Swissôtel Al Murooj Dubai",
    description: isEnglish 
      ? "Elegant hotel with garden setting, located across from Dubai Mall"
      : "فندق أنيق مع حدائق، يقع مقابل دبي مول",
    image: "/lovable-uploads/9c33b5a1-e237-4ff0-b166-252db33a8650.png",
    price: isEnglish ? "From $180/night" : "من ١٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Garden Setting", "Dubai Mall View", "Swimming Pool", "Multiple Restaurants"]
      : ["إطلالة على الحدائق", "إطلالة على دبي مول", "مسبح", "مطاعم متعددة"],
  },
  {
    id: "dubai-10",
    title: "Millenium Tower",
    description: isEnglish 
      ? "High-rise hotel in Sheikh Zayed Road with panoramic city views"
      : "فندق برج شاهق في شارع الشيخ زايد مع إطلالات بانورامية على المدينة",
    image: "/lovable-uploads/f34412be-acb1-4d2e-ad82-778a8459d0f5.png",
    price: isEnglish ? "From $150/night" : "من ١٥٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["City Views", "Rooftop Pool", "Business Center", "Metro Access"]
      : ["إطلالات على المدينة", "مسبح على السطح", "مركز أعمال", "وصول إلى المترو"],
  },
];
