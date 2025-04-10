
import { FeaturedHotel } from "@/types/featuredHotel";

export const getDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "dubai-1",
    title: isEnglish ? "Dusit Thani Dubai" : "دوسيت ثاني دبي",
    description: isEnglish 
      ? "Located on Sheikh Zayed Road near Dubai Mall"
      : "شارع الشيخ زايد بلقرب من دبي مول",
    image: "/lovable-uploads/824fc3b1-3711-4a96-9796-797108bf3049.png",
    price: isEnglish ? "From 600 SAR/night" : "من 600 SAR / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Butler Service", "Underwater Restaurant", "Gold Interiors"]
      : ["شاطئ خاص", "خدمة كبير الخدم", "مطعم تحت الماء", "ديكورات ذهبية"],
  },
  {
    id: "dubai-2",
    title: isEnglish ? "Atlantis The Palm" : "أتلانتس النخلة",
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
    title: isEnglish ? "Address Downtown" : "العنوان وسط المدينة",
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
  {
    id: "dubai-4",
    title: isEnglish ? "Jumeirah Beach Hotel" : "فندق جميرا بيتش",
    description: isEnglish 
      ? "Wave-shaped beachfront hotel with Wild Wadi access"
      : "فندق على شكل موجة على الشاطئ مع وصول إلى وايلد وادي",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "From $300/night" : "من ٣٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Wild Wadi Waterpark Access", "Private Beach", "Sea View Rooms", "Multiple Restaurants"]
      : ["وصول إلى وايلد وادي ووتر بارك", "شاطئ خاص", "غرف بإطلالة على البحر", "مطاعم متعددة"],
  },
  {
    id: "dubai-5",
    title: isEnglish ? "One&Only The Palm" : "ون آند أونلي النخلة",
    description: isEnglish 
      ? "Boutique luxury resort on Palm Jumeirah"
      : "منتجع فاخر بوتيك على نخلة جميرا",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "From $500/night" : "من ٥٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Guerlain Spa", "Michelin Star Restaurant", "Luxury Villas"]
      : ["شاطئ خاص", "سبا جيرلان", "مطعم ميشلان ستار", "فلل فاخرة"],
  },
];

