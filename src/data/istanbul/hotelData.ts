
import { FeaturedHotel } from "@/types/featuredHotel";

export const getIstanbulHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-1",
    title: "TRYP By Wyndham Istanbul Sisli",
    description: isEnglish 
      ? "Located in Sisli, one of Istanbul's commercial centers, and 250 meters from Cevahir Mall"
      : "يقع فندق راديسون بلو، إسطنبول شيشلي في شيشلي وهو أحد المراكز التجارية في إسطنبول، وعلى بعد 250 متر من جواهر مول",
    image: "/lovable-uploads/bb7290a5-caa1-4431-9f7f-f5ce07434801.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["City View", "Spa", "Fine Dining", "Modern Building"]
      : ["إطلالة على المدينة", "سبا", "مطعم فاخر", "مبنى عصري"],
  },
  {
    id: "istanbul-2",
    title: "Grand Aras Hotel & Suites",
    description: isEnglish 
      ? "Ottoman imperial palace converted into a luxury hotel in the historic center"
      : "قصر عثماني إمبراطوري تم تحويله إلى فندق فاخر في المركز التاريخي",
    image: "/lovable-uploads/bb7f6ff6-9745-4086-9a5b-d444c318c7e1.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic Palace", "Infinity Pool", "Ottoman Cuisine", "Luxury Spa"]
      : ["قصر تاريخي", "مسبح لا نهائي", "مطبخ عثماني", "سبا فاخر"],
  },
  {
    id: "istanbul-3",
    title: "Holmark Hotel & Spa Istanbul",
    description: isEnglish 
      ? "Modern luxury in the heart of Istanbul, near Taksim Square"
      : "فخامة عصرية في قلب اسطنبول، بالقرب من ميدان تقسيم",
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
    title: "Ramada Plaza by Wyndham Istanbul",
    description: isEnglish 
      ? "Elegant luxury hotel in the Sultanahmet district, walking distance to Hagia Sophia"
      : "فندق فاخر أنيق في حي السلطان أحمد، على مسافة قريبة سيرًا على الأقدام من آيا صوفيا",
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
    title: "Sura Hagia Sophia Hotel İstanbul",
    description: isEnglish 
      ? "Boutique hotel in the historic Fatih district, minutes from Blue Mosque"
      : "فندق بوتيك في منطقة الفاتح التاريخية، على بعد دقائق من المسجد الأزرق",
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
    title: "The Stay",
    description: isEnglish 
      ? "Luxury boutique hotel in the upscale Nişantaşı area, Istanbul's fashion district"
      : "فندق بوتيك فاخر في منطقة نيشان تشي الراقية، حي الأزياء في اسطنبول",
    image: "/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png",
    price: isEnglish ? "From $550/night" : "من ٥٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Designer Interiors", "Gourmet Restaurant", "Fashion District", "Premium Shopping"]
      : ["تصميمات داخلية مميزة", "مطعم فاخر", "حي الأزياء", "تسوق راقي"],
  },
  // New Hotel 4
  {
    id: "istanbul-7",
    title: "Delta Hotels Istanbul Levent",
    description: isEnglish 
      ? "Luxury hotel offering panoramic views of the Bosphorus in the Levent business district"
      : "فندق فاخر يوفر إطلالات بانورامية على البوسفور في حي ليفنت التجاري",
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
    title: "Arts Hotel Taksim",
    description: isEnglish 
      ? "Waterfront luxury with Asian-inspired elegance, near Taksim Square"
      : "فخامة على الواجهة البحرية بأناقة مستوحاة من آسيا، بالقرب من ميدان تقسيم",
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
    title: "Wyndham Istanbul Old City Hotel",
    description: isEnglish 
      ? "Elegant hotel in the historic Sultanahmet district, steps from Grand Bazaar" 
      : "فندق أنيق في حي السلطان أحمد التاريخي، على بعد خطوات من البازار الكبير",
    image: "/lovable-uploads/93ccb194-adbd-4192-b9b8-21145160620a.png",
    price: isEnglish ? "From $290/night" : "من ٢٩٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Sultanahmet Location", "Ottoman Architecture", "Turkish Breakfast", "Spa Services"]
      : ["موقع في السلطان أحمد", "عمارة عثمانية", "إفطار تركي", "خدمات سبا"],
  },
];
