
import { FeaturedHotel } from "@/types/featuredHotel";

export const getKuwaitHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "kuwait-1",
    title: isEnglish ? "Four Seasons Hotel Kuwait" : "فندق فورسيزونز الكويت",
    description: isEnglish 
      ? "Luxury hotel in the heart of Kuwait City with panoramic views"
      : "فندق فاخر في قلب مدينة الكويت مع إطلالات بانورامية",
    image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
    price: isEnglish ? "From $380/night" : "من ٣٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Rooftop Pool", "Luxury Spa", "Fine Dining", "City Views"]
      : ["مسبح على السطح", "سبا فاخر", "مطاعم راقية", "إطلالات على المدينة"],
  },
  {
    id: "kuwait-2",
    title: isEnglish ? "Jumeirah Messilah Beach Hotel" : "فندق جميرا المسيلة بيتش",
    description: isEnglish 
      ? "Beachfront luxury resort with private beach access"
      : "منتجع فاخر على الواجهة البحرية مع وصول خاص للشاطئ",
    image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Six Pools", "Talise Spa", "Kids Club"]
      : ["شاطئ خاص", "ستة مسابح", "تاليس سبا", "نادي للأطفال"],
  },
  {
    id: "kuwait-3",
    title: isEnglish ? "The Regency Kuwait" : "ذا ريجنسي الكويت",
    description: isEnglish 
      ? "Elegant 5-star hotel with Arabian Gulf views and private beach"
      : "فندق فاخر من فئة الخمس نجوم مع إطلالات على الخليج العربي وشاطئ خاص",
    image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
    price: isEnglish ? "From $320/night" : "من ٣٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Royal Club Lounge", "Spa & Fitness", "Gourmet Dining"]
      : ["شاطئ خاص", "صالة النادي الملكي", "سبا ولياقة بدنية", "مطاعم فاخرة"],
  },
  {
    id: "kuwait-4",
    title: isEnglish ? "Symphony Style Kuwait" : "سيمفوني ستايل الكويت",
    description: isEnglish 
      ? "Contemporary luxury hotel with unique design and sea views"
      : "فندق فاخر معاصر بتصميم فريد وإطلالات على البحر",
    image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
    price: isEnglish ? "From $290/night" : "من ٢٩٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Six Senses Spa", "Six Symphony Restaurant", "Sea View", "Kids Pool"]
      : ["سبا سيكس سينسز", "مطعم سيكس سيمفوني", "إطلالة على البحر", "مسبح للأطفال"],
  },
  {
    id: "kuwait-5",
    title: isEnglish ? "Grand Hyatt Kuwait" : "جراند حياة الكويت",
    description: isEnglish 
      ? "Modern luxury hotel connected to 360 Mall with premium amenities"
      : "فندق فاخر حديث متصل بمول 360 مع مرافق متميزة",
    image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
    price: isEnglish ? "From $310/night" : "من ٣١٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Mall Access", "Luxury Spa", "Fitness Center", "Fine Dining"]
      : ["وصول للمول", "سبا فاخر", "مركز لياقة بدنية", "مطاعم راقية"],
  },
];
