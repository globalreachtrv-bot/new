
import { FeaturedHotel } from "@/types/featuredHotel";

export const getPhuketHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "phuket-1",
    title: isEnglish ? "Amanpuri Resort" : "منتجع أمانبوري",
    description: isEnglish 
      ? "Luxury resort with private beach access and panoramic ocean views"
      : "منتجع فاخر مع وصول خاص إلى الشاطئ وإطلالات بانورامية على المحيط",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $550/night" : "من ٥٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Infinity Pool", "Spa Services", "Fine Dining"]
      : ["شاطئ خاص", "مسبح لا نهائي", "خدمات سبا", "مطاعم فاخرة"],
  },
  {
    id: "phuket-2",
    title: isEnglish ? "Banyan Tree Phuket" : "بانيان تري بوكيت",
    description: isEnglish 
      ? "All-villa sanctuary with private pools and tropical gardens"
      : "ملاذ من الفلل مع مسابح خاصة وحدائق استوائية",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Pool Villas", "Golf Course", "Spa Sanctuary", "Beachfront"]
      : ["فلل بمسابح خاصة", "ملعب غولف", "ملاذ سبا", "على الشاطئ"],
  },
  {
    id: "phuket-3",
    title: isEnglish ? "Sri Panwa Luxury Resort" : "منتجع سري بانوا الفاخر",
    description: isEnglish 
      ? "Perched on a hilltop with breathtaking Andaman Sea views"
      : "يقع على قمة تل مع إطلالات خلابة على بحر أندامان",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $480/night" : "من ٤٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Panoramic Views", "Infinity Pools", "Baba Nest Rooftop Bar", "Luxury Spa"]
      : ["إطلالات بانورامية", "مسابح لا نهائية", "بار بابا نست على السطح", "سبا فاخر"],
  },
  {
    id: "phuket-4",
    title: isEnglish ? "Keemala Phuket" : "كيمالا بوكيت",
    description: isEnglish 
      ? "Enchanting eco-luxury resort with unique bird's nest villas"
      : "منتجع فاخر صديق للبيئة مع فلل عش الطيور الفريدة",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $520/night" : "من ٥٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Tree Pool Houses", "Holistic Spa", "Organic Cuisine", "Rainforest Setting"]
      : ["منازل بمسابح على الأشجار", "سبا شامل", "مطبخ عضوي", "إعداد الغابة المطيرة"],
  },
  {
    id: "phuket-5",
    title: isEnglish ? "Rosewood Phuket" : "روزوود بوكيت",
    description: isEnglish 
      ? "Sophisticated beachfront retreat with sleek pavilions and villas"
      : "ملاذ راقي على الشاطئ مع أجنحة وفلل أنيقة",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
    price: isEnglish ? "From $600/night" : "من ٦٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Beachfront Location", "Wellness Pavilions", "Organic Garden", "Kids Club"]
      : ["موقع على الشاطئ", "أجنحة العافية", "حديقة عضوية", "نادي للأطفال"],
  },
];
