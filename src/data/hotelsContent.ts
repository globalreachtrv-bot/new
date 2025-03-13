
interface Deal {
  title: string;
  description: string;
  price: string;
  image: string;
}

export interface HotelsContent {
  title: string;
  subtitle: string;
  chartTitle: string;
  deals: Deal[];
}

export const hotelsContent: Record<string, HotelsContent> = {
  en: {
    title: "Packages Around the World",
    subtitle: "Discover our best hotel deals",
    chartTitle: "Most Popular Destinations from Saudi Arabia",
    deals: [
      {
        title: "Bosnia and Herzegovina Package",
        description: "8 days, 7 nights\nPick-up from airport\nHotel Melek Regency Sarajevo - 5 stars\nBreakfast included for 2 persons\nTaxes included",
        price: "Starting from $1,733",
        image: "/lovable-uploads/331982b4-c45f-4e62-8a68-48351f1377f7.png"
      },
      {
        title: "Istanbul Package - 10 Days",
        description: "10 days, 9 nights\nAirport transfers included\nIstanbul Hotel - 5 stars\nHilton Bursa Hotel - 5 stars\nBreakfast included\nDaily touristic tours\nTaxes included",
        price: "Starting from $2,293",
        image: "/lovable-uploads/ce73e4c2-60c9-4521-81a6-a40bf33f59e1.png"
      },
      {
        title: "Azerbaijan Package - 7 Days",
        description: "7 days, 6 nights\nAirport transfers included\nBaku - Gabala\n5-star hotels\nBreakfast included\nDaily touristic tours\nTaxes included",
        price: "Starting from $1,413",
        image: "/lovable-uploads/c4110423-e10f-4a24-bef0-d158eb12a725.png"
      },
      {
        title: "Northern Turkey",
        description: "10 days, 9 nights\nAirport pickup & drop-off included\nTrabzon - Rize\n5-star hotels\nBreakfast included for 2 persons\nTaxes included",
        price: "Starting from $1,947",
        image: "/lovable-uploads/bc9486a9-42c2-4435-b658-42f6e4c28225.png"
      },
      {
        title: "Georgia Package",
        description: "10 days, 9 nights\nAirport transfers included\nTbilisi - Borjomi - Batumi\n5-star hotels\nBreakfast included\nGuided tours included\nTaxes included",
        price: "Starting from $1,500",
        image: "/lovable-uploads/22ccb1fe-56e7-4207-8638-bfb0a6d7aff1.png"
      },
      {
        title: "Armenia Package",
        description: "7 days, 6 nights\nAirport transfers included\nYerevan & Lake Sevan\n5-star hotels\nBreakfast included\nGuided tours included\nTaxes included",
        price: "Starting from $1,600",
        image: "/lovable-uploads/c38e7230-873f-4dbf-8262-0edfecc49f10.png"
      },
      {
        title: "Albania Package",
        description: "10 days, 9 nights\nAirport transfers included\nTirana & Albanian Riviera\n5-star hotels\nBreakfast included\nGuided tours included\nTaxes included",
        price: "Starting from $1,400",
        image: "/lovable-uploads/4d70bc9f-eb6c-4d82-b6eb-87794e378042.png"
      },
      {
        title: "Serbia Package",
        description: "8 days, 7 nights\nAirport pickup & drop-off included\nBelgrade & Novi Sad\n5-star hotels\nBreakfast included for 2 persons\nTaxes included",
        price: "Starting from $1,350",
        image: "/lovable-uploads/a28f8088-1869-4337-bfc4-245b9c3c9e03.png"
      }
    ]
  },
  ar: {
    title: "باقات حول العالم",
    subtitle: "اكتشف أفضل عروض الفنادق لدينا",
    chartTitle: "الوجهات الأكثر طلباً من السعودية",
    deals: [
      {
        title: "باكج البوسنة والهرسك",
        description: "٨ أيام، ٧ ليالي\nاستقبال وتوديع من المطار\nفندق ملك رجنسي سراييفو - ٥ نجوم\nشامل الإفطار لشخصين\nشامل الضريبة",
        price: "6500 ريال",
        image: "/lovable-uploads/331982b4-c45f-4e62-8a68-48351f1377f7.png"
      },
      {
        title: "باكج اسطنبول 10 ايام",
        description: "١٠ أيام، ٩ ليالي\nشامل الاستقبال والتوصيل\nفندق إسطنبول - ٥ نجوم\nفندق هيلتون بورصة - ٥ نجوم\nشامل الإفطار\nشامل جولات سياحية\nشامل الضريبة",
        price: "8600 ريال",
        image: "/lovable-uploads/ce73e4c2-60c9-4521-81a6-a40bf33f59e1.png"
      },
      {
        title: "باكج اذربيجان 7 ايام",
        description: "٧ أيام، ٦ ليالي\nشامل الاستقبال والتوصيل\nباكو - قبالا\nفنادق ٥ نجوم\nشامل الإفطار\nشامل جولات سياحية\nشامل الضريبة",
        price: "5300 ريال",
        image: "/lovable-uploads/c4110423-e10f-4a24-bef0-d158eb12a725.png"
      },
      {
        title: "شمال تركيا",
        description: "١٠ أيام، ٩ ليالي\nسيارة استلام وتسليم من المطار\nطرابزون - ازنقول\nفنادق ٥ نجوم\nشامل الإفطار لشخصين\nشامل الضريبة",
        price: "7300 ريال",
        image: "/lovable-uploads/bc9486a9-42c2-4435-b658-42f6e4c28225.png"
      },
      {
        title: "باكج جورجيا",
        description: "١٠ أيام، ٩ ليالي\nشامل الاستقبال والتوصيل\nتبليسي - برجومي - باتومي\nفنادق ٥ نجوم\nشامل الإفطار\nشامل جولات سياحية\nشامل الضريبة",
        price: "5600 ريال",
        image: "/lovable-uploads/22ccb1fe-56e7-4207-8638-bfb0a6d7aff1.png"
      },
      {
        title: "باكج ارمينيا",
        description: "٧ أيام، ٦ ليالي\nشامل الاستقبال والتوصيل\nيريفان وبحيرة سيفان\nفنادق ٥ نجوم\nشامل الإفطار\nشامل جولات سياحية\nشامل الضريبة",
        price: "6000 ريال",
        image: "/lovable-uploads/c38e7230-873f-4dbf-8262-0edfecc49f10.png"
      },
      {
        title: "باكج البانيا",
        description: "١٠ أيام، ٩ ليالي\nشامل الاستقبال والتوصيل\nتيرانا والريفيرا الألبانية\nفنادق ٥ نجوم\nشامل الإفطار\nشامل جولات سياحية\nشامل الضريبة",
        price: "5250 ريال",
        image: "/lovable-uploads/4d70bc9f-eb6c-4d82-b6eb-87794e378042.png"
      },
      {
        title: "باكج صربيا",
        description: "٨ أيام، ٧ ليالي\nسيارة استلام وتسليم من المطار\nبلغراد ونوفي ساد\nفنادق ٥ نجوم\nشامل الإفطار لشخصين\nشامل الضريبة",
        price: "5050 ريال",
        image: "/lovable-uploads/a28f8088-1869-4337-bfc4-245b9c3c9e03.png"
      }
    ]
  }
};
