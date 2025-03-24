
import { FeaturedHotel } from "@/types/featuredHotel";

export const getDowntownDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "dubai-6",
    title: "Rove Downtown",
    description: isEnglish 
      ? "Modern lifestyle hotel in Downtown Dubai, minutes from Burj Khalifa"
      : "فندق عصري في وسط دبي، على بعد دقائق من برج خليفة",
    image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png",
    price: isEnglish ? "From $120/night" : "من ١٢٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Downtown Location", "Tech-Friendly Rooms", "Outdoor Pool", "Co-working Space"]
      : ["موقع وسط المدينة", "غرف مجهزة تقنيًا", "مسبح خارجي", "مساحة عمل مشتركة"],
  },
  {
    id: "dubai-7",
    title: "Vida Dubai Mall",
    description: isEnglish 
      ? "Boutique lifestyle hotel connected to Dubai Mall with spectacular views"
      : "فندق بوتيك متصل بدبي مول مع إطلالات رائعة",
    image: "/lovable-uploads/a1d3df5a-3224-464e-ba8f-54fb31b617b7.png",
    price: isEnglish ? "From $210/night" : "من ٢١٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Mall Access", "Dubai Fountain View", "Yoga Deck", "Contemporary Design"]
      : ["وصول مباشر للمول", "إطلالة على نافورة دبي", "منصة يوجا", "تصميم معاصر"],
  },
  {
    id: "dubai-9",
    title: "Boulevard Crescent",
    description: isEnglish 
      ? "Modern serviced apartments in Downtown Dubai overlooking the Opera District"
      : "شقق حديثة مخدومة في وسط دبي تطل على منطقة الأوبرا",
    image: "/lovable-uploads/ed18b203-10e9-4036-986d-75a5ec883a5a.png",
    price: isEnglish ? "From $190/night" : "من ١٩٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Serviced Apartments", "Opera View", "Fitness Center", "Infinity Pool"]
      : ["شقق مخدومة", "إطلالة على الأوبرا", "مركز لياقة بدنية", "مسبح لا نهائي"],
  },
];
