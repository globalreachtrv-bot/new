
import { FeaturedHotel } from "@/types/featuredHotel";

export const getLuxuryDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "dubai-1",
    title: "Burj Al Arab Jumeirah",
    description: isEnglish 
      ? "Iconic 7-star luxury hotel on its own island"
      : "فندق أيقوني بـ 7 نجوم على جزيرته الخاصة",
    image: "/lovable-uploads/97d8acbf-c1f5-4398-88d9-67ad54ea3dae.png",
    price: isEnglish ? "From $1000/night" : "من ١٠٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Butler Service", "Underwater Restaurant", "Gold Interiors"]
      : ["شاطئ خاص", "خدمة كبير الخدم", "مطعم تحت الماء", "ديكورات ذهبية"],
  },
  {
    id: "dubai-2",
    title: "Atlantis The Palm",
    description: isEnglish 
      ? "Luxury resort on the iconic Palm Jumeirah"
      : "منتجع فاخر على نخلة جميرا الشهيرة",
    image: "/lovable-uploads/0e33c37e-10fd-4fba-81d2-79066fa72d08.png",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Aquaventure Waterpark", "Lost Chambers Aquarium", "Celebrity Chef Restaurants", "Palm Location"]
      : ["حديقة أكوافنتشر المائية", "متحف الحجرات المفقودة للأحياء المائية", "مطاعم من طهاة مشاهير", "موقع النخلة"],
  },
  {
    id: "dubai-3",
    title: "Address Downtown",
    description: isEnglish 
      ? "Luxury hotel with stunning views of Burj Khalifa"
      : "فندق فاخر مع إطلالات خلابة على برج خليفة",
    image: "/lovable-uploads/ec026ce6b-696c-42bc-af74-0bc8a17c871d.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Burj Khalifa View", "Dubai Mall Access", "Infinity Pool", "Spa"]
      : ["إطلالة على برج خليفة", "وصول إلى دبي مول", "مسبح لا نهائي", "سبا"],
  },
  {
    id: "dubai-11",
    title: "JW Marriott Marquis Hotel Dubai",
    description: isEnglish 
      ? "One of the world's tallest hotels located in Business Bay with luxury amenities"
      : "أحد أطول فنادق العالم يقع في الخليج التجاري مع مرافق فاخرة",
    image: "/lovable-uploads/a33f3c3d-e14e-4db5-930c-d47eecb276ff.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["World's Tallest Hotel", "Multiple Restaurants", "Luxury Spa", "Skyline Views"]
      : ["أطول فندق في العالم", "مطاعم متعددة", "سبا فاخر", "إطلالات على أفق المدينة"],
  },
  {
    id: "dubai-8",
    title: "Taj Dubai",
    description: isEnglish 
      ? "Luxury hotel in Business Bay with views of Burj Khalifa and Indian-inspired elegance"
      : "فندق فاخر في الخليج التجاري مع إطلالات على برج خليفة وأناقة مستوحاة من الهند",
    image: "/lovable-uploads/cf57459c-11ee-4fd6-9f56-286ed9cd7a6f.png",
    price: isEnglish ? "From $250/night" : "من ٢٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Indian Cuisine", "Luxury Spa", "Infinity Pool", "Business Bay Location"]
      : ["مطبخ هندي", "سبا فاخر", "مسبح لا نهائي", "موقع الخليج التجاري"],
  },
];
