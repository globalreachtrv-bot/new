
import { FeaturedHotel } from "@/types/featuredHotel";

export const getBursaHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "bursa-1",
    title: isEnglish ? "Sheraton Bursa Hotel" : "فندق شيراتون بورصة",
    description: isEnglish 
      ? "Luxury hotel with excellent amenities in the heart of Bursa"
      : "فندق فاخر مع مرافق ممتازة في قلب بورصة",
    image: "/lovable-uploads/fd5d85bd-f8c0-49ec-b038-1855070bb4b4.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["City Center", "Spa Center", "Fine Dining", "Business Center"]
      : ["وسط المدينة", "مركز سبا", "مطعم فاخر", "مركز أعمال"],
  },
  {
    id: "bursa-2",
    title: isEnglish ? "Hilton Bursa Convention Center & Spa" : "هيلتون بورصة للمؤتمرات والسبا",
    description: isEnglish 
      ? "Modern luxury hotel with convention facilities and spa"
      : "فندق فاخر حديث مع مرافق للمؤتمرات وسبا",
    image: "/lovable-uploads/fd5d85bd-f8c0-49ec-b038-1855070bb4b4.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Convention Center", "Spa & Wellness", "Swimming Pool", "Restaurants"]
      : ["مركز مؤتمرات", "سبا وعافية", "حمام سباحة", "مطاعم"],
  },
  {
    id: "bursa-3",
    title: isEnglish ? "Mövenpick Hotel and Thermal Spa Bursa" : "موفنبيك للفنادق والمنتجعات الحرارية بورصة",
    description: isEnglish 
      ? "Elegant hotel with thermal spa and mountain views"
      : "فندق أنيق مع منتجع حراري وإطلالات على الجبال",
    image: "/lovable-uploads/fd5d85bd-f8c0-49ec-b038-1855070bb4b4.png",
    price: isEnglish ? "From $290/night" : "من ٢٩٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Thermal Spa", "Mountain Views", "Gourmet Dining", "Fitness Center"]
      : ["منتجع حراري", "إطلالات على الجبال", "مطعم فاخر", "مركز لياقة بدنية"],
  }
];
