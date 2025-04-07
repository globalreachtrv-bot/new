
import { FeaturedHotel } from "@/types/featuredHotel";

export const getLuxuryHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-2",
    title: "Grand Aras Hotel & Suites",
    description: isEnglish 
      ? "Luxury hotel located in Sisli, near Cevahir Mall, in the heart of Istanbul"
      : "فندق وأجنحة غراند أراس في شيشلي في القرب من مول جواهر في قلب اسطنبول",
    image: "/lovable-uploads/72fd7e6d-c078-4015-b49d-a367ec27e4cd.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic Palace", "Infinity Pool", "Ottoman Cuisine", "Luxury Spa"]
      : ["قصر تاريخي", "مسبح لا نهائي", "مطبخ عثماني", "سبا فاخر"],
  },
  {
    id: "istanbul-4",
    title: "Ramada Plaza by Wyndham Istanbul",
    description: isEnglish 
      ? "Elegant luxury hotel in the Sultanahmet district, walking distance to Hagia Sophia"
      : "فندق فاخر أنيق في حي السلطان أحمد، على مسافة قريبة سيرًا على الأقدام من آيا صوفيا",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $450/night" : "من ٤٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic District", "Rooftop Terrace", "Turkish Bath", "Hagia Sophia View"]
      : ["حي تاريخي", "شرفة السطح", "حمام تركي", "إطلالة على آيا صوفيا"],
  },
  {
    id: "istanbul-6",
    title: isEnglish ? "Ibis Hotel Sisli" : "فندق ايبيس شيشلي",
    description: isEnglish 
      ? "Located in Sisli district on the main street, economical, family-friendly, close to markets with connecting rooms available"
      : "في منطقه ششلي على الشارع الرئيسى، اقتصادي، عائلي، قريب من الاسواق، يتوفر غرف متصله",
    image: "/lovable-uploads/1e412e38-73bd-42b9-8926-5592ea2f449f.png",
    price: isEnglish ? "From $180/night" : "من ١٨٠$ / ليلة",
    rating: 3,
    features: isEnglish 
      ? ["Economical", "Family-Friendly", "Close to Markets", "Connecting Rooms"]
      : ["اقتصادي", "عائلي", "قريب من الاسواق", "غرف متصلة"],
  },
  {
    id: "istanbul-15",
    title: isEnglish ? "JW Marriott Istanbul - Bosphorus" : "جيه دبليو ماريوت إسطنبول - البوسفور",
    description: isEnglish 
      ? "Ultra-luxury hotel with extraordinary service and panoramic Bosphorus views"
      : "فندق فائق الفخامة مع خدمة استثنائية وإطلالات بانورامية على البوسفور",
    image: "/lovable-uploads/27cb9ee5-5a98-4394-a3f1-fa8ff151cf77.png",
    price: isEnglish ? "From $550/night" : "من ٥٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Premium Suites", "Michelin Dining", "Luxury Spa", "Concierge Service"]
      : ["أجنحة فاخرة", "مطعم ميشلان", "سبا فاخر", "خدمة كونسيرج"],
  },
  {
    id: "istanbul-16",
    title: isEnglish ? "JW Marriott Hotel Istanbul Marmara Sea" : "جيه دبليو ماريوت إسطنبول مرمرة سي",
    description: isEnglish 
      ? "Exceptional hotel with two swimming pools (1 open), wellness center and spa, non-smoking rooms, and fitness center"
      : "فندق استثنائي مسبحان (1 مفتوح)، مركز عافية وسبا، غرف لغير المدخنين، مركز للياقة البدنية",
    image: "/lovable-uploads/970bacf8-fae4-494a-aa58-ffc68ae7bf02.png",
    price: isEnglish ? "From $450/night" : "من ٤٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Two Swimming Pools", "Wellness Center", "Spa Services", "Fitness Center"]
      : ["مسبحان", "مركز عافية", "خدمات سبا", "مركز للياقة البدنية"],
  }
];
