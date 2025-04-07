
import { FeaturedHotel } from "@/types/featuredHotel";

export const getBusinessHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-13",
    title: isEnglish ? "Delta Hotels by Marriott Istanbul Levent" : "دلتا هوتلز باي ماريوت إسطنبول ليفينت",
    description: isEnglish 
      ? "One of the most beautiful hotels in Levent due to its proximity to markets and good services"
      : "من اجمل الفنادق في ليفنت لقربه من الأسواق وخدماته الجيده",
    image: "/lovable-uploads/a5b32e32-ab92-47ca-9088-81c1decc764d.png",
    price: isEnglish ? "From $260/night" : "من ٢٦٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Indoor Pool", "Fitness Center", "Close to Markets", "Quality Services"]
      : ["مسبح داخلي", "مركز للياقة البدنية", "قريب من الأسواق", "خدمات جيدة"],
  },
  {
    id: "istanbul-18",
    title: isEnglish ? "Ramada Plaza by Wyndham Istanbul City Center" : "رمادا بلازا باي ويندهام إسطنبول سيتي سنتر",
    description: isEnglish 
      ? "This hotel is beyond description.. amazing location, outdoor pool, wellness center and spa, fitness center"
      : "هذا الفندق فوق الوصف .. الموقع رهيب، مسبح خارجي، مركز عافية وسبا، مركز للياقة البدنية",
    image: "/lovable-uploads/6f54f9fe-fa11-40eb-917f-b63ddb7a723e.png",
    price: isEnglish ? "From $380/night" : "من ٣٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Prime Location", "Outdoor Pool", "Wellness & Spa", "Fitness Center"]
      : ["موقع ممتاز", "مسبح خارجي", "مركز عافية وسبا", "مركز للياقة البدنية"],
  }
];
