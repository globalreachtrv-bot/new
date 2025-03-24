
import { FeaturedHotel } from "@/types/featuredHotel";

export const getBeachDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "dubai-12",
    title: "DoubleTree by Hilton Dubai - Jumeirah Beach",
    description: isEnglish 
      ? "Beachfront hotel located on The Walk at Jumeirah Beach Residence"
      : "فندق على الواجهة البحرية يقع على ممشى جميرا بيتش ريزيدنس",
    image: "/lovable-uploads/c4110423-e10f-4a24-bef0-d158eb12a725.png",
    price: isEnglish ? "From $230/night" : "من ٢٣٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Beachfront", "Private Beach", "Sea View Rooms", "The Walk Location"]
      : ["واجهة بحرية", "شاطئ خاص", "غرف بإطلالة على البحر", "موقع على الممشى"],
  },
  {
    id: "dubai-13",
    title: "Hilton Dubai Jumeirah",
    description: isEnglish 
      ? "Luxury beachfront resort on Jumeirah Beach with private beach access"
      : "منتجع فاخر على شاطئ جميرا مع وصول خاص للشاطئ",
    image: "/lovable-uploads/47a2c529-2c5a-46f4-8b18-6245e2ebb73c.png",
    price: isEnglish ? "From $270/night" : "من ٢٧٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Water Sports", "Beach Bars", "Family-Friendly"]
      : ["شاطئ خاص", "رياضات مائية", "مشروبات على الشاطئ", "مناسب للعائلات"],
  },
  {
    id: "dubai-14",
    title: "Sofitel Dubai Jumeirah Beach",
    description: isEnglish 
      ? "French luxury hotel on Jumeirah Beach Residence with Mediterranean theme"
      : "فندق فرنسي فاخر في جميرا بيتش ريزيدنس بطابع البحر المتوسط",
    image: "/lovable-uploads/47327ce4-6759-423a-beea-7c7fb5347357.png",
    price: isEnglish ? "From $250/night" : "من ٢٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["French Luxury", "Mediterranean Decor", "Beachfront", "Gourmet Dining"]
      : ["فخامة فرنسية", "ديكور البحر المتوسط", "واجهة بحرية", "مطاعم راقية"],
  },
  {
    id: "dubai-15",
    title: "Alphatel Beach Hostel JBR - Jumeirah Beach",
    description: isEnglish 
      ? "Modern hostel accommodation in the vibrant Jumeirah Beach Residence area"
      : "سكن عصري في منطقة جميرا بيتش ريزيدنس النابضة بالحياة",
    image: "/lovable-uploads/f7518ea1-53dd-4d9a-8892-e32c78c869b7.png",
    price: isEnglish ? "From $60/night" : "من ٦٠$ / ليلة",
    rating: 3,
    features: isEnglish 
      ? ["Budget-Friendly", "Social Atmosphere", "Beach Access", "Communal Spaces"]
      : ["اقتصادي", "أجواء اجتماعية", "وصول للشاطئ", "مساحات مشتركة"],
  },
];
