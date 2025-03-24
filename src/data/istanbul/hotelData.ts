
import { FeaturedHotel } from "@/types/featuredHotel";

export const getIstanbulHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-1",
    title: isEnglish ? "TRYP By Wyndham Istanbul Sisli" : "تريب باي ويندام إسطنبول شيشلي",
    description: isEnglish 
      ? "Modern hotel in the vibrant Sisli district"
      : "فندق عصري في حي شيشلي النابض بالحياة",
    image: "/lovable-uploads/bb7290a5-caa1-4431-9f7f-f5ce07434801.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["City View", "Spa", "Fine Dining", "Modern Building"]
      : ["إطلالة على المدينة", "سبا", "مطعم فاخر", "مبنى عصري"],
  },
  {
    id: "istanbul-2",
    title: isEnglish ? "Grand Aras Hotel & Suites" : "جراند أراس للفنادق والأجنحة - شيشلي",
    description: isEnglish 
      ? "Ottoman imperial palace converted into a luxury hotel"
      : "قصر عثماني إمبراطوري تم تحويله إلى فندق فاخر",
    image: "/lovable-uploads/bb7f6ff6-9745-4086-9a5b-d444c318c7e1.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic Palace", "Infinity Pool", "Ottoman Cuisine", "Luxury Spa"]
      : ["قصر تاريخي", "مسبح لا نهائي", "مطبخ عثماني", "سبا فاخر"],
  },
  {
    id: "istanbul-3",
    title: isEnglish ? "Holmark Hotel & Spa Istanbul" : "فندق وسبا هولمارك إسطنبول - شيشلي",
    description: isEnglish 
      ? "Modern luxury in the heart of Istanbul"
      : "فخامة عصرية في قلب اسطنبول",
    image: "/lovable-uploads/d9505715-41cb-4731-a7a3-252a08619acd.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Shopping Mall Access", "Spa", "Panoramic Views", "Butler Service"]
      : ["وصول إلى مركز تسوق", "سبا", "إطلالات بانورامية", "خدمة كبير الخدم"],
  },
  // New Hotel 1
  {
    id: "istanbul-4",
    title: isEnglish ? "Ramada Plaza by Wyndham Istanbul" : "رمادا بلازا باي ويند هام إسطنبول",
    description: isEnglish 
      ? "Elegant luxury hotel in Sultanahmet district near major attractions"
      : "فندق فاخر أنيق في حي السلطان أحمد بالقرب من المعالم الرئيسية",
    image: "/lovable-uploads/81ad15d7-4e66-4ac9-b781-caae5db61d42.png",
    price: isEnglish ? "From $450/night" : "من ٤٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic District", "Rooftop Terrace", "Turkish Bath", "Hagia Sophia View"]
      : ["حي تاريخي", "شرفة السطح", "حمام تركي", "إطلالة على آيا صوفيا"],
  },
  // New Hotel 2
  {
    id: "istanbul-5",
    title: isEnglish ? "Sura Hagia Sophia Hotel İstanbul" : "سورا آيا صوفيا هوتيل إسطنبول",
    description: isEnglish 
      ? "Boutique hotel in the historic Fatih district"
      : "فندق بوتيك في منطقه الفاتح التاريخية",
    image: "/lovable-uploads/a3e45b11-b443-4a4c-a19b-a9d2dfe5448b.png",
    price: isEnglish ? "From $320/night" : "من ٣٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Heritage Building", "Agatha Christie Suite", "Orient Express History", "Afternoon Tea"]
      : ["مبنى تراثي", "جناح أجاثا كريستي", "تاريخ أورينت إكسبريس", "شاي بعد الظهر"],
  },
  // New Hotel 3
  {
    id: "istanbul-6",
    title: isEnglish ? "Ciragan Palace Kempinski" : "قصر سيراجان كمبينسكي",
    description: isEnglish 
      ? "Ottoman imperial palace on the shores of the Bosphorus"
      : "قصر عثماني إمبراطوري على ضفاف البوسفور",
    image: "/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png",
    price: isEnglish ? "From $550/night" : "من ٥٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Waterfront Palace", "Historic Suites", "Ottoman Spa", "Fine Dining"]
      : ["قصر على الواجهة البحرية", "أجنحة تاريخية", "سبا عثماني", "مطاعم فاخرة"],
  },
  // New Hotel 4
  {
    id: "istanbul-7",
    title: isEnglish ? "Delta Hotels Istanbul Levent" : "دلتا هوتيلز إسطنبول ليفنت",
    description: isEnglish 
      ? "Luxury hotel offering panoramic views of the Bosphorus"
      : "فندق فاخر يوفر إطلالات بانورامية على البوسفور",
    image: "/lovable-uploads/b76534f9-d157-4c57-a036-d419f590d711.png",
    price: isEnglish ? "From $420/night" : "من ٤٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Rooftop Pool", "Spa with Turkish Bath", "Club Lounge"]
      : ["إطلالة على البوسفور", "مسبح على السطح", "سبا مع حمام تركي", "صالة النادي"],
  },
  // New Hotel 5
  {
    id: "istanbul-8",
    title: isEnglish ? "Arts Hotel Taksim" : "آرتس هوتيل تقسيم",
    description: isEnglish 
      ? "Waterfront luxury with Asian-inspired elegance"
      : "فخامة على الواجهة البحرية بأناقة مستوحاة من آسيا",
    image: "/lovable-uploads/af6d62f8-5f14-4737-a244-ff22f63db702.png",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Waterfront Location", "Chinese Restaurant", "CHI Spa", "Marble Bathrooms"]
      : ["موقع على الواجهة البحرية", "مطعم صيني", "سبا تشي", "حمامات رخامية"],
  },
  // New Hotel 6
  {
    id: "istanbul-9",
    title: isEnglish ? "Wyndham Istanbul Old City Hotel" : "ويندام إسطنبول المدينة القديمة",
    description: isEnglish 
      ? "Elegant hotel in the historic Sultanahmet district near major attractions" 
      : "فندق أنيق في حي السلطان أحمد التاريخي بالقرب من المعالم السياحية الرئيسية",
    image: "/lovable-uploads/93ccb194-adbd-4192-b9b8-21145160620a.png",
    price: isEnglish ? "From $290/night" : "من ٢٩٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Sultanahmet Location", "Ottoman Architecture", "Turkish Breakfast", "Spa Services"]
      : ["موقع في السلطان أحمد", "عمارة عثمانية", "إفطار تركي", "خدمات سبا"],
  },
];
