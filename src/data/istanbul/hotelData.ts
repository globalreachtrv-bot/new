import { FeaturedHotel } from "@/types/featuredHotel";

export const getIstanbulHotels = (isEnglish: boolean): FeaturedHotel[] => [
  {
    id: "istanbul-1",
    title: isEnglish ? "Tryp by Wyndham Istanbul Sisli" : "تريب باي ويندام إسطنبول شيشلي",
    description: isEnglish 
      ? "Located in Sisli, one of Istanbul's commercial centers, and 250 meters from Cevahir Mall"
      : "يقع فندق راديسون بلو، إسطنبول شيشلي في شيشلي وهو أحد المراكز التجارية في إسطنبول، وعلى بعد 250 متر من جواهر مول",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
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
      ? "Luxury hotel located in Sisli, near Cevahir Mall, in the heart of Istanbul"
      : "فندق وأجنحة غراند أراس في شيشلي في القرب من مول جواهر في قلب اسطنبول",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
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
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $280/night" : "من ٢٨٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Shopping Mall Access", "Spa", "Panoramic Views", "Butler Service"]
      : ["وصول إلى مركز تسوق", "سبا", "إطلالات بانورامية", "خدمة كبير الخدم"],
  },
  {
    id: "istanbul-4",
    title: "Ramada Plaza by Wyndham Istanbul",
    description: isEnglish 
      ? "Elegant luxury hotel in the Sultanahmet district, walking distance to Hagia Sophia"
      : "فندق فاخر أنيق في حي السلطان أحمد، على مسافة قريبة سيرًا على الأقدام من آيا صوفيا",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $450/night" : "من ٤٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Historic District", "Rooftop Terrace", "Turkish Bath", "Hagia Sophia View"]
      : ["حي تاريخي", "شرفة السطح", "حمام تركي", "إطلالة على آيا صوفيا"],
  },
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
    id: "istanbul-6",
    title: "The Stay",
    description: isEnglish 
      ? "Luxury boutique hotel in the upscale Nişantaşı area, Istanbul's fashion district"
      : "فندق بوتيك فاخر في منطقة نيشان تشي الراقية، حي الأزياء في اسطنبول",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $550/night" : "من ٥٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Designer Interiors", "Gourmet Restaurant", "Fashion District", "Premium Shopping"]
      : ["تصميمات داخلية مميزة", "مطعم فاخر", "حي الأزياء", "تسوق راقي"],
  },
  {
    id: "istanbul-7",
    title: "Delta Hotels Istanbul Levent",
    description: isEnglish 
      ? "Luxury hotel offering panoramic views of the Bosphorus in the Levent business district"
      : "فندق فاخر يوفر إطلالات بانورامية على البوسفور في حي ليفنت التجاري",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $420/night" : "من ٤٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Rooftop Pool", "Spa with Turkish Bath", "Club Lounge"]
      : ["إطلالة على البوسفور", "مسبح على السطح", "سبا مع حمام تركي", "صالة النادي"],
  },
  {
    id: "istanbul-8",
    title: "Arts Hotel Taksim",
    description: isEnglish 
      ? "Waterfront luxury with Asian-inspired elegance, near Taksim Square"
      : "فخامة على الواجهة البحرية بأناقة مستوحاة من آسيا، بالقرب من ميدان تقسيم",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $400/night" : "من ٤٠٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Waterfront Location", "Chinese Restaurant", "CHI Spa", "Marble Bathrooms"]
      : ["موقع على الواجهة البحرية", "مطعم صيني", "سبا تشي", "حمامات رخامية"],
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
  },
  // إضافة الفنادق الجديدة
  {
    id: "istanbul-10",
    title: isEnglish ? "Istanbul Marriott Hotel - Sisli" : "فندق ماريوت إسطنبول - شيشلي",
    description: isEnglish 
      ? "Luxury hotel with modern amenities and panoramic city views in Sisli district"
      : "فندق فاخر مع مرافق عصرية وإطلالات بانورامية على المدينة في منطقة شيشلي",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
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
  },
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
    id: "istanbul-14",
    title: isEnglish ? "Radisson Blu - Bosphorus" : "راديسون بلو - البوسفور",
    description: isEnglish 
      ? "Elegant hotel with stunning Bosphorus views and luxury amenities"
      : "فندق أنيق مع إطلالات خلابة على البوسفور ومرافق فاخرة",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $420/night" : "من ٤٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Fine Dining", "Spa Services", "Luxury Suites"]
      : ["إطلالة على البوسفور", "مطعم فاخر", "خدمات سبا", "أجنحة فاخرة"],
  },
  {
    id: "istanbul-15",
    title: isEnglish ? "JW Marriott Istanbul - Bosphorus" : "جيه دبليو ماريوت إسطنبول - البوسفور",
    description: isEnglish 
      ? "Ultra-luxury hotel with extraordinary service and panoramic Bosphorus views"
      : "فندق فائق الفخامة مع خدمة استثنائية وإطلالات بانورامية على البوسفور",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png",
    price: isEnglish ? "From $550/night" : "من ٥٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Premium Suites", "Michelin Dining", "Luxury Spa", "Concierge Service"]
      : ["أجنحة فاخرة", "مطعم ميشلان", "سبا فاخر", "خدمة كونسيرج"],
  },
  {
    id: "istanbul-16",
    title: isEnglish ? "JW Marriott Hotel Istanbul Marmara Sea" : "جيه دبليو ماريوت إسطنبول مرمرة سي",
    description: isEnglish 
      ? "Exceptional hotel with two swimming pools (1 open), wellness center and spa, non-smoking rooms, and fitness center"
      : "فندق استثنائي مسبحان (1 مفتوح)، مركز عافية وسبا، غرف لغير المدخنين، مركز للياقة البدنية",
    image: "/lovable-uploads/970bacf8-fae4-494a-aa58-ffc68ae7bf02.png",
    price: isEnglish ? "From $450/night" : "من ٤٥٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Two Swimming Pools", "Wellness Center", "Spa Services", "Fitness Center"]
      : ["مسبحان", "مركز عافية", "خدمات سبا", "مركز للياقة البدنية"],
  },
  {
    id: "istanbul-17",
    title: isEnglish ? "Opera Hotel Bosphorus" : "فندق أوبرا البوسفور",
    description: isEnglish 
      ? "Exceptional hotel with excellent location close to Taksim and the sea, outdoor pool, wellness center and spa, fitness center"
      : "فندق استثنائي الموقع ممتاز وقريبة لتقسيم والبحر، مسبح خارجي، مركز عافية وسبا، مركز للياقة البدنية",
    image: "/lovable-uploads/469bace9-f8c5-47b3-9f7c-9eece16c9c01.png",
    price: isEnglish ? "From $420/night" : "من ٤٢٠$ / ليلة",
    rating: 5,
    features: isEnglish 
      ? ["Bosphorus View", "Outdoor Pool", "Wellness & Spa", "Fitness Center"]
      : ["إطلالة على البوسفور", "مسبح خارجي", "مركز عافية وسبا", "مركز للياقة البدنية"],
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
