
import { Hotel } from "@/types/hotel";

export const getSharmResorts = (isEnglish: boolean): Hotel[] => [
  {
    title: isEnglish ? "Rixos Premium Seagate" : "ريكسوس بريميوم سيجيت",
    images: ["/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"],
    price: isEnglish ? "8,042 SAR" : "8,042 ريال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 8,042 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 8,042 ريال"
  },
  {
    title: isEnglish ? "Baron Resort Sharm El Sheikh" : "بارون ريزورت شرم الشيخ",
    images: ["/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"],
    price: isEnglish ? "3,387 SAR" : "3,387 ريال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 3,387 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 3,387 ريال"
  },
  {
    title: isEnglish ? "Mövenpick Resort Sharm El Sheikh" : "منتجع موڤنبيك شرم الشيخ",
    images: ["/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"],
    price: isEnglish ? "3,013 SAR" : "3,013 ريال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 3,013 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 3,013 ريال"
  },
  {
    title: isEnglish ? "Marriott Beach Resort Sharm El Sheikh" : "ماريوت الشاطىء شرم الشيخ",
    images: ["/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png"],
    price: isEnglish ? "2,926 SAR" : "2,926 ريال",
    stars: 5,
    description: isEnglish 
      ? "5 Days\nDeluxe Room\nAll meals included\nTax Included\nPrice: 2,926 SAR" 
      : "٥ أيام\nغرفة ديلوكس\nشامل جميع الوجبات\nشامل الضريبة\nالسعر: 2,926 ريال"
  }
];
