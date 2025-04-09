
import { FeaturedHotel } from "@/types/featuredHotel";

export const getMakkahHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "makkah-1",
    title: isEnglish ? "Conrad Makkah" : "كونراد مكة",
    description: isEnglish 
      ? "Luxurious 5-star hotel located in the heart of Makkah, just steps away from the Holy Mosque"
      : "فندق فاخر من فئة 5 نجوم يقع في قلب مكة، على بعد خطوات من المسجد الحرام",
    image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?q=80&w=2000",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Near Haram", "Luxury Rooms", "Fine Dining", "Premium Services"]
      : ["قريب من الحرم", "غرف فاخرة", "مطاعم راقية", "خدمات متميزة"],
  },
  {
    id: "makkah-2",
    title: isEnglish ? "Raffles Makkah Palace" : "قصر رافلز مكة",
    description: isEnglish 
      ? "Ultra-luxury hotel offering breathtaking views of the Grand Mosque and the Kaaba"
      : "فندق فائق الفخامة يوفر إطلالات خلابة على المسجد الحرام والكعبة المشرفة",
    image: "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?q=80&w=2000",
    price: isEnglish ? "From $450/night" : "من ٤٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Kaaba View", "Butler Service", "Spa", "Gourmet Restaurants"]
      : ["إطلالة على الكعبة", "خدمة مساعد شخصي", "سبا", "مطاعم فاخرة"],
  },
  {
    id: "makkah-3",
    title: isEnglish ? "Hilton Makkah Convention Hotel" : "فندق هيلتون مكة للمؤتمرات",
    description: isEnglish 
      ? "Modern convention hotel with easy access to the Holy Mosque via the Shuttle Bus"
      : "فندق مؤتمرات حديث مع سهولة الوصول إلى المسجد الحرام عبر حافلة مكوكية",
    image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?q=80&w=2000",
    price: isEnglish ? "From $290/night" : "من ٢٩٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Business Center", "Free Shuttle", "Multiple Restaurants", "Fitness Center"]
      : ["مركز أعمال", "حافلة مجانية", "مطاعم متعددة", "مركز لياقة بدنية"],
  },
  {
    id: "madinah-1",
    title: isEnglish ? "The Oberoi Madinah" : "أوبروي المدينة",
    description: isEnglish 
      ? "Luxury hotel located just steps away from the Prophet's Mosque in Madinah"
      : "فندق فاخر يقع على بعد خطوات من المسجد النبوي الشريف في المدينة المنورة",
    image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?q=80&w=2000",
    price: isEnglish ? "From $320/night" : "من ٣٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Prophet's Mosque View", "24-Hour Room Service", "Fine Dining", "Business Center"]
      : ["إطلالة على المسجد النبوي", "خدمة غرف على مدار 24 ساعة", "مطاعم فاخرة", "مركز أعمال"],
  },
  {
    id: "madinah-2",
    title: isEnglish ? "Marriott Madinah" : "ماريوت المدينة",
    description: isEnglish 
      ? "Premium hotel offering excellent hospitality and convenient location near the Prophet's Mosque"
      : "فندق ممتاز يقدم ضيافة متميزة وموقع مريح بالقرب من المسجد النبوي",
    image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?q=80&w=2000",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Premium Location", "Luxury Rooms", "Multiple Dining Options", "Conference Facilities"]
      : ["موقع ممتاز", "غرف فاخرة", "خيارات متعددة للطعام", "مرافق للمؤتمرات"],
  },
];
