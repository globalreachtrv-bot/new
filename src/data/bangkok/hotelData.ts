
import { FeaturedHotel } from "@/types/featuredHotel";

export const getBangkokHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "bangkok-1",
    title: isEnglish ? "Mandarin Oriental Bangkok" : "ماندارين أورينتال بانكوك",
    description: isEnglish 
      ? "Luxury hotel with exceptional service along the Chao Phraya River"
      : "فندق فاخر مع خدمة استثنائية على ضفاف نهر تشاو فرايا",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Riverside Views", "Award-winning Spa", "9 Restaurants", "Outdoor Pool"]
      : ["إطلالات على النهر", "سبا حائز على جوائز", "٩ مطاعم", "مسبح خارجي"],
  },
  {
    id: "bangkok-2",
    title: isEnglish ? "The Siam Hotel" : "فندق ذا سيام",
    description: isEnglish 
      ? "Boutique urban luxury retreat with art deco influences"
      : "ملاذ فاخر حضري بوتيك بتأثيرات فن الديكو",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Pool Villas", "Muay Thai Boxing Ring", "Riverside Location", "Personal Butlers"]
      : ["فلل بمسابح خاصة", "حلبة ملاكمة مواي تاي", "موقع على ضفاف النهر", "خدم شخصيون"],
  },
  {
    id: "bangkok-3",
    title: isEnglish ? "Banyan Tree Bangkok" : "بانيان تري بانكوك",
    description: isEnglish 
      ? "Sky-high luxury with vertigo-inducing rooftop restaurants and bars"
      : "فخامة عالية مع مطاعم وحانات على السطح تسبب الدوار",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $250/night" : "من ٢٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Rooftop Restaurant", "Luxury Spa", "Skyline Views", "Serenity Club"]
      : ["مطعم على السطح", "سبا فاخر", "إطلالات على الأفق", "نادي السكينة"],
  },
  {
    id: "bangkok-4",
    title: isEnglish ? "lebua at State Tower" : "ليبوا في ستيت تاور",
    description: isEnglish 
      ? "Iconic all-suite hotel featured in 'The Hangover Part II'"
      : "فندق أيقوني مكون من أجنحة فقط ظهر في فيلم 'ذا هانجوفر بارت 2'",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $200/night" : "من ٢٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Sky Bar", "Michelin Star Dining", "Balcony Suites", "City Views"]
      : ["سكاي بار", "مطعم ميشلان", "أجنحة بشرفات", "إطلالات على المدينة"],
  },
  {
    id: "bangkok-5",
    title: isEnglish ? "SO/ Bangkok" : "إس أو/ بانكوك",
    description: isEnglish 
      ? "Fashion-forward hotel with designs by Christian Lacroix"
      : "فندق متطور في عالم الأزياء بتصاميم من كريستيان لاكروا",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $180/night" : "من ١٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Infinity Pool", "Designer Interiors", "Park Views", "SO Spa"]
      : ["مسبح لا نهائي", "تصميمات داخلية من مصممين", "إطلالات على الحديقة", "سبا إس أو"],
  },
];
