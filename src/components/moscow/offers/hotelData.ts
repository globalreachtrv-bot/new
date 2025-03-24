
import { Hotel } from "@/types/hotel";

interface MoscowHotel {
  title: string;
  stars: number;
  description: string;
  image: string;
  price?: string;
}

export const getMoscowHotels = (isEnglish: boolean): MoscowHotel[] => [
  {
    title: isEnglish ? "St. Regis Moscow Nikolskaya" : "فندق سانت ريجيس موسكو نيكولسكايا",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "7962 SAR" : "7962 ريال"
  },
  {
    title: isEnglish ? "Savoy Hotel Moscow" : "فندق سافوي",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "4386 SAR" : "4386 ريال"
  },
  {
    title: isEnglish ? "Baltschug Kempinski Moscow" : "فندق بالتشوغ كيمبينسكي موسكو",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "6035 SAR" : "6035 ريال"
  },
  {
    title: isEnglish ? "Continental Hotel Moscow" : "فندق كونتيننتال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "5818 SAR" : "5818 ريال"
  },
  {
    title: isEnglish ? "Marriott Royal Aurora Moscow" : "فندق ماريوت رويال أورورا موسكو",
    stars: 5,
    description: isEnglish 
      ? "Experience luxury in the heart of Moscow" 
      : "استمتع بالفخامة في قلب موسكو",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"
  },
  {
    title: isEnglish ? "Hyatt Regency Moscow Petrovsky Park" : "حياة ريجنسي موسكو بتروفسكي بارك",
    stars: 5,
    description: isEnglish 
      ? "Iconic luxury hotel with stunning views" 
      : "فندق فاخر مميز مع إطلالات خلابة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"
  },
  {
    title: isEnglish ? "Four Seasons Hotel Moscow" : "فندق فور سيزونز موسكو",
    stars: 5,
    description: isEnglish 
      ? "Modern luxury near Red Square" 
      : "فخامة عصرية بالقرب من الساحة الحمراء",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"
  },
  {
    title: isEnglish ? "Lotte Hotel Moscow" : "فندق لوت موسكو",
    stars: 5,
    description: isEnglish 
      ? "Contemporary elegance in Moscow" 
      : "أناقة معاصرة في موسكو",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"
  },
  {
    title: isEnglish ? "National Hotel Moscow" : "فندق ناشيونال موسكو",
    stars: 4,
    description: isEnglish 
      ? "Historic luxury in central Moscow" 
      : "فخامة تاريخية في وسط موسكو",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"
  },
  {
    title: isEnglish ? "Crowne Plaza Moscow" : "كراون بلازا موسكو",
    stars: 4,
    description: isEnglish 
      ? "Business luxury in the city center" 
      : "فخامة الأعمال في وسط المدينة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"
  },
  {
    title: isEnglish ? "Novotel Moscow Centre" : "نوفوتيل موسكو سنتر",
    stars: 4,
    description: isEnglish 
      ? "Modern comfort in Moscow's heart" 
      : "راحة عصرية في قلب موسكو",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"
  },
  {
    title: isEnglish ? "Penta Hotel Moscow, Arbat" : "فندق بنتا موسكو، أربات",
    stars: 4,
    description: isEnglish 
      ? "Comfortable stay in Moscow" 
      : "إقامة مريحة في موسكو",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"
  },
  {
    title: isEnglish ? "Boutique Hotel Arbat" : "فندق بوتيك أربات",
    stars: 4,
    description: isEnglish 
      ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "3511 SAR" : "3511 ريال"
  },
  {
    title: isEnglish ? "Hotel Prosko Moscow" : "فندق بروسكو موسكو",
    stars: 4,
    description: isEnglish 
      ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "3264 SAR" : "3264 ريال"
  },
  {
    title: isEnglish ? "Hotel Mercure Arbat Moskva" : "فندق ميركيور أربات موسكفا",
    stars: 4,
    description: isEnglish 
      ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "4737 SAR" : "4737 ريال"
  },
  {
    title: isEnglish ? "Intermark Residence Hotel & Resort" : "فندق ومنتجع إنترمارك ريزيدنس",
    stars: 5,
    description: isEnglish 
      ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    price: isEnglish ? "6359 SAR" : "6359 ريال"
  }
];
