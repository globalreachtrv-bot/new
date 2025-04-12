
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
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    price: isEnglish ? "7962 SAR" : "7962 ريال"
  },
  {
    title: isEnglish ? "Savoy Hotel Moscow" : "فندق سافوي",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    price: isEnglish ? "4386 SAR" : "4386 ريال"
  },
  {
    title: isEnglish ? "Baltschug Kempinski Moscow" : "فندق بالتشوغ كيمبينسكي موسكو",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "https://images.unsplash.com/photo-1584132869994-873f9363a562",
    price: isEnglish ? "6035 SAR" : "6035 ريال"
  },
  {
    title: isEnglish ? "Continental Hotel Moscow" : "فندق كونتيننتال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٥ أيام\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "https://images.unsplash.com/photo-1519449556851-5720b33024e7",
    price: isEnglish ? "5818 SAR" : "5818 ريال"
  },
  {
    title: isEnglish ? "Marriott Royal Aurora Moscow" : "فندق ماريوت رويال أورورا موسكو",
    stars: 5,
    description: isEnglish 
      ? "Experience luxury in the heart of Moscow" 
      : "استمتع بالفخامة في قلب موسكو",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791",
    price: isEnglish ? "5200 SAR" : "5200 ريال"
  },
  {
    title: isEnglish ? "Hyatt Regency Moscow Petrovsky Park" : "حياة ريجنسي موسكو بتروفسكي بارك",
    stars: 5,
    description: isEnglish 
      ? "Iconic luxury hotel with stunning views" 
      : "فندق فاخر مميز مع إطلالات خلابة",
    image: "https://images.unsplash.com/photo-1519690889869-e705e59f72e1",
    price: isEnglish ? "4900 SAR" : "4900 ريال"
  },
  {
    title: isEnglish ? "Four Seasons Hotel Moscow" : "فندق فور سيزونز موسكو",
    stars: 5,
    description: isEnglish 
      ? "Modern luxury near Red Square" 
      : "فخامة عصرية بالقرب من الساحة الحمراء",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
    price: isEnglish ? "7100 SAR" : "7100 ريال"
  },
  {
    title: isEnglish ? "Lotte Hotel Moscow" : "فندق لوت موسكو",
    stars: 5,
    description: isEnglish 
      ? "Contemporary elegance in Moscow" 
      : "أناقة معاصرة في موسكو",
    image: "https://images.unsplash.com/photo-1548438294-1ad5d5f4f063",
    price: isEnglish ? "6800 SAR" : "6800 ريال"
  },
  {
    title: isEnglish ? "National Hotel Moscow" : "فندق ناشيونال موسكو",
    stars: 4,
    description: isEnglish 
      ? "Historic luxury in central Moscow" 
      : "فخامة تاريخية في وسط موسكو",
    image: "https://images.unsplash.com/photo-1444201983204-c43cbd584d93",
    price: isEnglish ? "4200 SAR" : "4200 ريال"
  },
  {
    title: isEnglish ? "Crowne Plaza Moscow" : "كراون بلازا موسكو",
    stars: 4,
    description: isEnglish 
      ? "Business luxury in the city center" 
      : "فخامة الأعمال في وسط المدينة",
    image: "https://images.unsplash.com/photo-1551016547-11a33d4e053c",
    price: isEnglish ? "3900 SAR" : "3900 ريال"
  },
  {
    title: isEnglish ? "Novotel Moscow Centre" : "نوفوتيل موسكو سنتر",
    stars: 4,
    description: isEnglish 
      ? "Modern comfort in Moscow's heart" 
      : "راحة عصرية في قلب موسكو",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    price: isEnglish ? "3500 SAR" : "3500 ريال"
  },
  {
    title: isEnglish ? "Penta Hotel Moscow, Arbat" : "فندق بنتا موسكو، أربات",
    stars: 4,
    description: isEnglish 
      ? "Comfortable stay in Moscow" 
      : "إقامة مريحة في موسكو",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39",
    price: isEnglish ? "3100 SAR" : "3100 ريال"
  },
  {
    title: isEnglish ? "Boutique Hotel Arbat" : "فندق بوتيك أربات",
    stars: 4,
    description: isEnglish 
      ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a",
    price: isEnglish ? "3511 SAR" : "3511 ريال"
  },
  {
    title: isEnglish ? "Hotel Prosko Moscow" : "فندق بروسكو موسكو",
    stars: 4,
    description: isEnglish 
      ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd",
    price: isEnglish ? "3264 SAR" : "3264 ريال"
  },
  {
    title: isEnglish ? "Hotel Mercure Arbat Moskva" : "فندق ميركيور أربات موسكفا",
    stars: 4,
    description: isEnglish 
      ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    price: isEnglish ? "4737 SAR" : "4737 ريال"
  },
  {
    title: isEnglish ? "Intermark Residence Hotel & Resort" : "فندق ومنتجع إنترمارك ريزيدنس",
    stars: 5,
    description: isEnglish 
      ? "7 Nights\nDeluxe Room\nBreakfast for Two\nTax Included" 
      : "٧ ليالي\nغرفة ديلوكس\nشامل الافطار لشخصين\nشامل الضريبة",
    image: "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8",
    price: isEnglish ? "6359 SAR" : "6359 ريال"
  }
];
