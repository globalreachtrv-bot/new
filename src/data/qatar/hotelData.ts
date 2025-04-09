
import { FeaturedHotel } from "@/types/featuredHotel";

export const getQatarHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "qatar-1",
    title: isEnglish ? "Mandarin Oriental Doha" : "ماندارين أورينتال الدوحة",
    description: isEnglish 
      ? "Luxury hotel in the heart of Msheireb Downtown Doha"
      : "فندق فاخر في قلب مشيرب داون تاون الدوحة",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Rooftop Pool", "Luxury Spa", "Fine Dining", "City Views"]
      : ["مسبح على السطح", "سبا فاخر", "مطاعم راقية", "إطلالات على المدينة"],
  },
  {
    id: "qatar-2",
    title: isEnglish ? "The St. Regis Doha" : "سانت ريجيس الدوحة",
    description: isEnglish 
      ? "Beachfront luxury resort with Arabian Gulf views"
      : "منتجع فاخر على الشاطئ مع إطلالات على الخليج العربي",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $320/night" : "من ٣٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Butler Service", "Olympic Pool", "Luxury Spa"]
      : ["شاطئ خاص", "خدمة كبير الخدم", "مسبح أوليمبي", "سبا فاخر"],
  },
  {
    id: "qatar-3",
    title: isEnglish ? "W Doha Hotel & Residences" : "فندق دبليو الدوحة والمساكن",
    description: isEnglish 
      ? "Contemporary luxury in West Bay with vibrant nightlife"
      : "فخامة معاصرة في الخليج الغربي مع حياة ليلية نابضة",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Trendy Bars", "Bliss Spa", "FIT Gym", "Innovative Dining"]
      : ["بارات عصرية", "سبا بليس", "صالة رياضية", "مطاعم مبتكرة"],
  },
  {
    id: "qatar-4",
    title: isEnglish ? "Four Seasons Hotel Doha" : "فور سيزونز الدوحة",
    description: isEnglish 
      ? "Beachfront resort with marina views and luxury amenities"
      : "منتجع على الشاطئ مع إطلالات على المارينا ومرافق فاخرة",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Five Pools", "Award-winning Spa", "Marina Views"]
      : ["شاطئ خاص", "خمسة مسابح", "سبا حائز على جوائز", "إطلالات على المارينا"],
  },
  {
    id: "qatar-5",
    title: isEnglish ? "Marsa Malaz Kempinski" : "مرسى ملاذ كمبينسكي",
    description: isEnglish 
      ? "Palace-like resort on The Pearl-Qatar's private island"
      : "منتجع يشبه القصر على جزيرة اللؤلؤة قطر الخاصة",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $330/night" : "من ٣٣٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Island", "Private Beach", "Outdoor Pools", "Luxurious Suites"]
      : ["جزيرة خاصة", "شاطئ خاص", "مسابح خارجية", "أجنحة فاخرة"],
  },
];
