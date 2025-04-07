
import { FeaturedHotel } from "@/types/featuredHotel";

export const getHistoricHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-5",
    title: "Sura Hagia Sophia Hotel İstanbul",
    description: isEnglish 
      ? "Boutique hotel in the historic Fatih district, minutes from Blue Mosque"
      : "فندق بوتيك في منطقة الفاتح التاريخية، على بعد دقائق من المسجد الأزرق",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $320/night" : "من ٣٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Heritage Building", "Agatha Christie Suite", "Orient Express History", "Afternoon Tea"]
      : ["مبنى تراثي", "جناح أجاثا كريستي", "تاريخ أورينت إكسبريس", "شاي بعد الظهر"],
  },
  {
    id: "istanbul-9",
    title: "Wyndham Istanbul Old City Hotel",
    description: isEnglish 
      ? "Elegant hotel in the historic Sultanahmet district, steps from Grand Bazaar" 
      : "فندق أنيق في حي السلطان أحمد التاريخي، على بعد خطوات من البازار الكبير",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $290/night" : "من ٢٩٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Sultanahmet Location", "Ottoman Architecture", "Turkish Breakfast", "Spa Services"]
      : ["موقع في السلطان أحمد", "عمارة عثمانية", "إفطار تركي", "خدمات سبا"],
  }
];
