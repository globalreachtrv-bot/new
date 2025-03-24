
import { FeaturedHotel } from "@/types/featuredHotel";

export const getDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "dubai-1",
    title: "Burj Al Arab Jumeirah",
    description: isEnglish 
      ? "Iconic 7-star luxury hotel on its own island"
      : "فندق أيقوني بـ 7 نجوم على جزيرته الخاصة",
    image: "/lovable-uploads/97d8acbf-c1f5-4398-88d9-67ad54ea3dae.png",
    price: isEnglish ? "From $1000/night" : "من ١٠٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Private Beach", "Butler Service", "Underwater Restaurant", "Gold Interiors"]
      : ["شاطئ خاص", "خدمة كبير الخدم", "مطعم تحت الماء", "ديكورات ذهبية"],
  },
  {
    id: "dubai-2",
    title: "Atlantis The Palm",
    description: isEnglish 
      ? "Luxury resort on the iconic Palm Jumeirah"
      : "منتجع فاخر على نخلة جميرا الشهيرة",
    image: "/lovable-uploads/0e33c37e-10fd-4fba-81d2-79066fa72d08.png",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Aquaventure Waterpark", "Lost Chambers Aquarium", "Celebrity Chef Restaurants", "Palm Location"]
      : ["حديقة أكوافنتشر المائية", "متحف الحجرات المفقودة للأحياء المائية", "مطاعم من طهاة مشاهير", "موقع النخلة"],
  },
  {
    id: "dubai-3",
    title: "Address Downtown",
    description: isEnglish 
      ? "Luxury hotel with stunning views of Burj Khalifa"
      : "فندق فاخر مع إطلالات خلابة على برج خليفة",
    image: "/lovable-uploads/ec026ce6b-696c-42bc-af74-0bc8a17c871d.png",
    price: isEnglish ? "From $350/night" : "من ٣٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Burj Khalifa View", "Dubai Mall Access", "Infinity Pool", "Spa"]
      : ["إطلالة على برج خليفة", "وصول إلى دبي مول", "مسبح لا نهائي", "سبا"],
  },
  // New Dubai Hotels
  {
    id: "dubai-4",
    title: "Dusit Thani Dubai",
    description: isEnglish 
      ? "Luxurious Thai-inspired hotel located in the heart of Dubai's financial district"
      : "فندق فاخر مستوحى من الطراز التايلاندي يقع في قلب الحي المالي بدبي",
    image: "/lovable-uploads/87d90ed3-6ab2-47c2-bbda-d97cfdc72f16.png",
    price: isEnglish ? "From $220/night" : "من ٢٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Thai-inspired Decor", "Rooftop Pool", "Luxury Spa", "Business District"]
      : ["ديكور مستوحى من تايلاند", "مسبح على السطح", "سبا فاخر", "منطقة الأعمال"],
  },
  {
    id: "dubai-5",
    title: "Swissôtel Al Murooj Dubai",
    description: isEnglish 
      ? "Elegant hotel with garden setting, located across from Dubai Mall"
      : "فندق أنيق مع حدائق، يقع مقابل دبي مول",
    image: "/lovable-uploads/9c33b5a1-e237-4ff0-b166-252db33a8650.png",
    price: isEnglish ? "From $180/night" : "من ١٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Garden Setting", "Dubai Mall View", "Swimming Pool", "Multiple Restaurants"]
      : ["إطلالة على الحدائق", "إطلالة على دبي مول", "مسبح", "مطاعم متعددة"],
  },
  {
    id: "dubai-6",
    title: "Rove Downtown",
    description: isEnglish 
      ? "Modern lifestyle hotel in Downtown Dubai, minutes from Burj Khalifa"
      : "فندق عصري في وسط دبي، على بعد دقائق من برج خليفة",
    image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png",
    price: isEnglish ? "From $120/night" : "من ١٢٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Downtown Location", "Tech-Friendly Rooms", "Outdoor Pool", "Co-working Space"]
      : ["موقع وسط المدينة", "غرف مجهزة تقنيًا", "مسبح خارجي", "مساحة عمل مشتركة"],
  },
  {
    id: "dubai-7",
    title: "Vida Dubai Mall",
    description: isEnglish 
      ? "Boutique lifestyle hotel connected to Dubai Mall with spectacular views"
      : "فندق بوتيك متصل بدبي مول مع إطلالات رائعة",
    image: "/lovable-uploads/a1d3df5a-3224-464e-ba8f-54fb31b617b7.png",
    price: isEnglish ? "From $210/night" : "من ٢١٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Mall Access", "Dubai Fountain View", "Yoga Deck", "Contemporary Design"]
      : ["وصول مباشر للمول", "إطلالة على نافورة دبي", "منصة يوجا", "تصميم معاصر"],
  },
  {
    id: "dubai-8",
    title: "Taj Dubai",
    description: isEnglish 
      ? "Luxury hotel in Business Bay with views of Burj Khalifa and Indian-inspired elegance"
      : "فندق فاخر في الخليج التجاري مع إطلالات على برج خليفة وأناقة مستوحاة من الهند",
    image: "/lovable-uploads/cf57459c-11ee-4fd6-9f56-286ed9cd7a6f.png",
    price: isEnglish ? "From $250/night" : "من ٢٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Indian Cuisine", "Luxury Spa", "Infinity Pool", "Business Bay Location"]
      : ["مطبخ هندي", "سبا فاخر", "مسبح لا نهائي", "موقع الخليج التجاري"],
  },
  {
    id: "dubai-9",
    title: "Boulevard Crescent",
    description: isEnglish 
      ? "Modern serviced apartments in Downtown Dubai overlooking the Opera District"
      : "شقق حديثة مخدومة في وسط دبي تطل على منطقة الأوبرا",
    image: "/lovable-uploads/ed18b203-10e9-4036-986d-75a5ec883a5a.png",
    price: isEnglish ? "From $190/night" : "من ١٩٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["Serviced Apartments", "Opera View", "Fitness Center", "Infinity Pool"]
      : ["شقق مخدومة", "إطلالة على الأوبرا", "مركز لياقة بدنية", "مسبح لا نهائي"],
  },
  {
    id: "dubai-10",
    title: "Millenium Tower",
    description: isEnglish 
      ? "High-rise hotel in Sheikh Zayed Road with panoramic city views"
      : "فندق برج شاهق في شارع الشيخ زايد مع إطلالات بانورامية على المدينة",
    image: "/lovable-uploads/f34412be-acb1-4d2e-ad82-778a8459d0f5.png",
    price: isEnglish ? "From $150/night" : "من ١٥٠$ / ليلة",
    rating: 4,
    features: isEnglish 
      ? ["City Views", "Rooftop Pool", "Business Center", "Metro Access"]
      : ["إطلالات على المدينة", "مسبح على السطح", "مركز أعمال", "وصول إلى المترو"],
  },
  {
    id: "dubai-11",
    title: "JW Marriott Marquis Hotel Dubai",
    description: isEnglish 
      ? "One of the world's tallest hotels located in Business Bay with luxury amenities"
      : "أحد أطول فنادق العالم يقع في الخليج التجاري مع مرافق فاخرة",
    image: "/lovable-uploads/a33f3c3d-e14e-4db5-930c-d47eecb276ff.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["World's Tallest Hotel", "Multiple Restaurants", "Luxury Spa", "Skyline Views"]
      : ["أطول فندق في العالم", "مطاعم متعددة", "سبا فاخر", "إطلالات على أفق المدينة"],
  },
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
