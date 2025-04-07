
import { FeaturedHotel } from "@/types/featuredHotel";

export const getSisliHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-1",
    title: isEnglish ? "Tryp by Wyndham Istanbul Sisli" : "تريب باي ويندام إسطنبول شيشلي",
    description: isEnglish 
      ? "Located in Sisli, one of Istanbul's commercial centers, and 250 meters from Cevahir Mall"
      : "يقع فندق راديسون بلو، إسطنبول شيشلي في شيشلي وهو أحد المراكز التجارية في إسطنبول، وعلى بعد 250 متر من جواهر مول",
    image: "/lovable-uploads/ffdf23fb-476c-45b5-903a-1edae35f4cbb.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["City View", "Spa", "Fine Dining", "Modern Building"]
      : ["إطلالة على المدينة", "سبا", "مطعم فاخر", "مبنى عصري"],
  },
  {
    id: "istanbul-3",
    title: "Holmark Hotel & Spa Istanbul",
    description: isEnglish 
      ? "Modern luxury in the heart of Istanbul, near Taksim Square"
      : "فخامة عصرية في قلب اسطنبول، بالقرب من ميدان تقسيم",
    image: "/lovable-uploads/ab61dbac-c14e-431d-a4db-21c200b31c8c.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Shopping Mall Access", "Spa", "Panoramic Views", "Butler Service"]
      : ["وصول إلى مركز تسوق", "سبا", "إطلالات بانورامية", "خدمة كبير الخدم"],
  },
  {
    id: "istanbul-10",
    title: isEnglish ? "Istanbul Marriott Hotel - Sisli" : "فندق ماريوت إسطنبول - شيشلي",
    description: isEnglish 
      ? "Luxury hotel with modern amenities and panoramic city views in Sisli district"
      : "فندق فاخر مع مرافق عصرية وإطلالات بانورامية على المدينة في منطقة شيشلي",
    image: "/lovable-uploads/d1666651-fd3e-4fcf-b2a2-b2fd9cb5a4af.png",
    price: isEnglish ? "From $380/night" : "من ٣٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Business Center", "Rooftop Restaurant", "Fitness Center", "Conference Rooms"]
      : ["مركز أعمال", "مطعم في السطح", "مركز لياقة بدنية", "قاعات مؤتمرات"],
  },
  {
    id: "istanbul-11",
    title: isEnglish ? "Holiday Inn Istanbul - Sisli" : "هوليداي إن إسطنبول - شيشلي",
    description: isEnglish 
      ? "Contemporary comfort in the heart of Sisli with excellent business facilities"
      : "راحة معاصرة في قلب شيشلي مع مرافق أعمال ممتازة",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $220/night" : "من ٢٢٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Business Lounge", "Family Rooms", "City View", "Restaurant"]
      : ["صالة أعمال", "غرف عائلية", "إطلالة على المدينة", "مطعم"],
  },
  {
    id: "istanbul-12",
    title: isEnglish ? "Ramada Hotel & Suites - Sisli" : "رامادا هوتيل آند سويتس - شيشلي",
    description: isEnglish 
      ? "Comfortable accommodations with modern amenities in the business district"
      : "إقامة مريحة مع مرافق عصرية في الحي التجاري",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $240/night" : "من ٢٤٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Suites Available", "Business Center", "Restaurant", "Meeting Rooms"]
      : ["أجنحة متاحة", "مركز أعمال", "مطعم", "غرف اجتماعات"],
  }
];
