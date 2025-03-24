
import { FeaturedHotel } from "@/types/featuredHotel";

export const getTrabzonHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "trabzon-1",
    title: isEnglish ? "DoubleTree by Hilton Trabzon" : "دبل تري باي هيلتون طرابزون",
    description: isEnglish 
      ? "A luxury hotel with stunning Black Sea views and premium amenities"
      : "فندق فاخر مع إطلالات خلابة على البحر الأسود ومرافق متميزة",
    image: "/lovable-uploads/ca57ccae-7c74-412a-ae7b-8b7e709abfe5.png",
    price: isEnglish ? "From $320/night" : "من ٣٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Sea View", "Spa Center", "Indoor Pool", "Fine Dining"]
      : ["إطلالة على البحر", "مركز سبا", "مسبح داخلي", "مطعم فاخر"],
  },
  {
    id: "trabzon-2",
    title: isEnglish ? "Radisson Blu Hotel Trabzon" : "راديسون بلو طرابزون",
    description: isEnglish 
      ? "Contemporary luxury in the heart of Trabzon with panoramic sea views"
      : "فخامة معاصرة في قلب طرابزون مع إطلالات بانورامية على البحر",
    image: "/lovable-uploads/ca57ccae-7c74-412a-ae7b-8b7e709abfe5.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Business Center", "Meeting Rooms", "Fitness Center", "Sea View"]
      : ["مركز أعمال", "قاعات اجتماعات", "مركز لياقة بدنية", "إطلالة على البحر"],
  },
  {
    id: "trabzon-3",
    title: isEnglish ? "Novotel Trabzon" : "نوفوتيل طرابزون",
    description: isEnglish 
      ? "Modern comfort with excellent amenities and convenient location"
      : "راحة عصرية مع مرافق ممتازة وموقع مناسب",
    image: "/lovable-uploads/ca57ccae-7c74-412a-ae7b-8b7e709abfe5.png",
    price: isEnglish ? "From $250/night" : "من ٢٥٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Family Rooms", "Restaurant", "Free Parking", "City Center"]
      : ["غرف عائلية", "مطعم", "موقف سيارات مجاني", "وسط المدينة"],
  }
];
