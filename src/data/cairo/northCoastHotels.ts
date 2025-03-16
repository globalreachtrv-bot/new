
import { Hotel } from "@/types/hotel";

export const getNorthCoastHotels = (isEnglish: boolean): Hotel[] => [
  {
    title: isEnglish ? "Regal Heights Hotel" : "فندق ريجال هايتس",
    images: ["/lovable-uploads/c462f459-9111-45ca-b2ba-f2e87d56cba4.png"],
    price: isEnglish ? "3,403 SAR" : "3,403 ريال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 3,403 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 3,403 ريال"
  },
  {
    title: isEnglish ? "Al Alamein Hotel" : "فندق العلمين",
    images: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"],
    price: isEnglish ? "4,980 SAR" : "4,980 ريال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 4,980 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 4,980 ريال"
  },
  {
    title: isEnglish ? "Tolip Sun Rise New Alamein Resort" : "منتجع توليب صن رايز العلمين الجديدة",
    images: ["/lovable-uploads/58b3288b-aaaf-44e1-a613-d5135848bd33.png"],
    price: isEnglish ? "4,350 SAR" : "4,350 ريال",
    stars: 4,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 4,350 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 4,350 ريال"
  },
  {
    title: isEnglish ? "Golden Ocean Marina" : "فندق جولدن أوشن مارينا",
    images: ["/lovable-uploads/38e8e032-ca01-44a6-94d1-349ae0e16bc7.png"],
    price: isEnglish ? "4,100 SAR" : "4,100 ريال",
    stars: 4,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 4,100 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 4,100 ريال"
  },
  {
    title: isEnglish ? "Crystal Inn by Al Masa Alamein" : "كريستال إن بواسطة الماسة العلمين",
    images: ["https://images.unsplash.com/photo-1586611292717-f828b167408c"],
    price: isEnglish ? "3,850 SAR" : "3,850 ريال",
    stars: 4,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 3,850 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 3,850 ريال"
  },
  {
    title: isEnglish ? "Porto Marina Resort & Spa" : "فندق بورتو مارينا والسبا",
    images: ["https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd"],
    price: isEnglish ? "5,750 SAR" : "5,750 ريال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 5,750 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 5,750 ريال"
  },
  {
    title: isEnglish ? "Rixos Alamein" : "ريكسوس العلمين",
    images: ["https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"],
    price: isEnglish ? "6,200 SAR" : "6,200 ريال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 6,200 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 6,200 ريال"
  },
  {
    title: isEnglish ? "Golden Lake Marina" : "فندق جولدن ليك مارينا",
    images: ["https://images.unsplash.com/photo-1564501049412-61c2a3083791"],
    price: isEnglish ? "4,500 SAR" : "4,500 ريال",
    stars: 4,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 4,500 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 4,500 ريال"
  }
];
