
import { FeaturedHotel } from "@/types/featuredHotel";

export const getBosphorusHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-7",
    title: isEnglish 
      ? "Swissotel The Bosphorus" 
      : "سويساوتيل ذا بوسفور",
    description: isEnglish 
      ? "Luxury hotel offering panoramic views of the Bosphorus in the Levent business district"
      : "فندق فاخر يوفر إطلالات بانورامية على البوسفور في حي ليفنت التجاري",
    image: "/lovable-uploads/29b9cbee-802c-4e95-8f81-0f43e716e684.png",
    price: isEnglish ? "From $420/night" : "من ٤٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Rooftop Pool", "Spa with Turkish Bath", "Club Lounge"]
      : ["إطلالة على البوسفور", "مسبح على السطح", "سبا مع حمام تركي", "صالة النادي"],
  },
  {
    id: "istanbul-8",
    title: "Arts Hotel Taksim",
    description: isEnglish 
      ? "Waterfront luxury with Asian-inspired elegance, near Taksim Square"
      : "فخامة على الواجهة البحرية بأناقة مستوحاة من آسيا، بالقرب من ميدان تقسيم",
    image: "/lovable-uploads/6c60d8c5-6bcb-4729-b31c-bc23624c0f2b.png",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Waterfront Location", "Chinese Restaurant", "CHI Spa", "Marble Bathrooms"]
      : ["موقع على الواجهة البحرية", "مطعم صيني", "سبا تشي", "حمامات رخامية"],
  },
  {
    id: "istanbul-14",
    title: isEnglish ? "Radisson Blu - Bosphorus" : "راديسون بلو - البوسفور",
    description: isEnglish 
      ? "Elegant hotel with stunning Bosphorus views and luxury amenities"
      : "فندق أنيق مع إطلالات خلابة على البوسفور ومرافق فاخرة",
    image: "/lovable-uploads/e11f25ad-c871-493d-a8bf-f56d99facb44.png",
    price: isEnglish ? "From $420/night" : "من ٤٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Fine Dining", "Spa Services", "Luxury Suites"]
      : ["إطلالة على البوسفور", "مطعم فاخر", "خدمات سبا", "أجنحة فاخرة"],
  },
  {
    id: "istanbul-17",
    title: isEnglish ? "Opera Hotel Bosphorus" : "فندق أوبرا البوسفور",
    description: isEnglish 
      ? "Exceptional hotel with excellent location close to Taksim and the sea, outdoor pool, wellness center and spa, fitness center"
      : "فندق استثنائي الموقع ممتاز وقريبة لتقسيم والبحر، مسبح خارجي، مركز عافية وسبا، مركز للياقة البدنية",
    image: "/lovable-uploads/469bace9-f8c5-47b3-9f7c-9eece16c9c01.png",
    price: isEnglish ? "From $420/night" : "من ٤٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Outdoor Pool", "Wellness & Spa", "Fitness Center"]
      : ["إطلالة على البوسفور", "مسبح خارجي", "مركز عافية وسبا", "مركز للياقة البدنية"],
  }
];
