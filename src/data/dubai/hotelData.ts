
import { FeaturedHotel } from "@/types/featuredHotel";

export const getDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "dubai-1",
    title: isEnglish ? "Radisson Blu Hotel, Istanbul Sisli" : "فندق راديسون بلو، إسطنبول شيشلي",
    description: isEnglish 
      ? "Iconic 7-star luxury hotel on its own island"
      : "فندق أيقوني بـ 7 نجوم على جزيرته الخاصة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "From $1000/night" : "من ١٠٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Butler Service", "Underwater Restaurant", "Gold Interiors"]
      : ["شاطئ خاص", "خدمة كبير الخدم", "مطعم تحت الماء", "ديكورات ذهبية"],
  },
  {
    id: "dubai-2",
    title: isEnglish ? "CVK Park Bosphorus" : "سي في كيه بارك باسفور",
    description: isEnglish 
      ? "Luxury resort on the iconic Palm Jumeirah"
      : "منتجع فاخر على نخلة جميرا الشهيرة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Aquaventure Waterpark", "Lost Chambers Aquarium", "Celebrity Chef Restaurants", "Palm Location"]
      : ["حديقة أكوافنتشر المائية", "متحف الحجرات المفقودة للأحياء المائية", "مطاعم من طهاة مشاهير", "موقع النخلة"],
  },
  {
    id: "dubai-3",
    title: isEnglish ? "Novotel Istanbul Bosphorus Hotel" : "فندق نوفوتيل إسطنبول البوسفور",
    description: isEnglish 
      ? "Luxury hotel with stunning views of Burj Khalifa"
      : "فندق فاخر مع إطلالات خلابة على برج خليفة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Burj Khalifa View", "Dubai Mall Access", "Infinity Pool", "Spa"]
      : ["إطلالة على برج خليفة", "وصول إلى دبي مول", "مسبح لا نهائي", "سبا"],
  },
];
