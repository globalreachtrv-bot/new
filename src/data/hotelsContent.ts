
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
        description: "🏨 Hotel Melek Regency Sarajevo - 5 stars\n⏱️ 8 days\n🥐 Breakfast included for 2 persons\n💰 Taxes included\n🚗 Airport pickup & drop-off included",
        price: "Starting from $1,733",
        image: "/lovable-uploads/331982b4-c45f-4e62-8a68-48351f1377f7.png"
      },
      {
        title: "Istanbul Package - 10 Days",
        description: "🌍 Istanbul - Bursa Package\n⏱️ 10 days\n🏨 5-star hotels\n🥐 Breakfast included\n🚗 Airport transfers included\n🗺️ Guided tours included\n🚌 Transportation to Bursa included\n🚕 Private car with driver",
        price: "Starting from $2,293",
        image: "/lovable-uploads/ce73e4c2-60c9-4521-81a6-a40bf33f59e1.png"
      },
      {
        title: "Azerbaijan Package - 7 Days",
        description: "🌍 Baku - Gabala\n⏱️ 7 days\n🏨 5-star hotels\n🥐 Breakfast included\n💰 Taxes included\n🚗 Airport transfers included\n🗺️ Daily touristic tours",
        price: "Starting from $1,413",
        image: "/lovable-uploads/c4110423-e10f-4a24-bef0-d158eb12a725.png"
      },
      {
        title: "Northern Turkey",
        description: "🌍 Trabzon - Rize\n⏱️ 10 days\n🏨 5-star hotels\n🥐 Breakfast included for 2 persons\n💰 Taxes included\n🚗 Airport pickup & drop-off included",
        price: "Starting from $1,947",
        image: "/lovable-uploads/bc9486a9-42c2-4435-b658-42f6e4c28225.png"
      },
      {
        title: "Georgia Package",
        description: "🌍 Tbilisi - Borjomi - Batumi\n⏱️ 10 days\n🏨 5-star hotels\n🥐 Breakfast included\n💰 Taxes included\n🚗 Airport transfers included\n🗺️ Guided tours included",
        price: "Starting from $1,500",
        image: "/lovable-uploads/22ccb1fe-56e7-4207-8638-bfb0a6d7aff1.png"
      },
      {
        title: "Armenia Package",
        description: "🌍 Yerevan & Lake Sevan\n⏱️ 7 days\n🏨 5-star hotels\n🥐 Breakfast included\n💰 Taxes included\n🚗 Airport transfers included\n🗺️ Guided tours included",
        price: "Starting from $1,600",
        image: "/lovable-uploads/c38e7230-873f-4dbf-8262-0edfecc49f10.png"
      },
      {
        title: "Albania Package",
        description: "🌍 Tirana & Albanian Riviera\n⏱️ 10 days\n🏨 5-star hotels\n🥐 Breakfast included\n💰 Taxes included\n🚗 Airport transfers included\n🗺️ Guided tours included",
        price: "Starting from $1,400",
        image: "/lovable-uploads/4d70bc9f-eb6c-4d82-b6eb-87794e378042.png"
      },
      {
        title: "Serbia Package",
        description: "🌍 Belgrade & Novi Sad\n⏱️ 8 days\n🏨 5-star hotels\n🥐 Breakfast included for 2 persons\n💰 Taxes included\n🚗 Airport pickup & drop-off included",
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
        description: "🌍 البوسنة والهرسك - سراييفو\n⏱️ 8 أيام\n🏨 فندق ملك رجنسي - 5 نجوم\n🥐 شامل الإفطار لشخصين\n💰 شامل الضريبة\n🚗 شامل الاستقبال والتوصيل",
        price: "6500 ريال",
        image: "/lovable-uploads/331982b4-c45f-4e62-8a68-48351f1377f7.png"
      },
      {
        title: "باكج اسطنبول 10 ايام",
        description: "🌍 اسطنبول - بورصة\n⏱️ 10 ايام\n🏨 فنادق 5 نجوم\n🥐 شامل الافطار\n🚗 شامل الاستقبال والتوصيل\n🗺️ شامل الجولات السياحية\n🚌 شامل التنقل الى بورصه\n🚕 سياره مع سائق",
        price: "8600 ريال",
        image: "/lovable-uploads/ce73e4c2-60c9-4521-81a6-a40bf33f59e1.png"
      },
      {
        title: "باكج اذربيجان 7 ايام",
        description: "🌍 باكو - قبالا\n⏱️ 7 أيام\n🏨 فنادق 5 نجوم\n🥐 شامل الإفطار\n💰 شامل الضريبة\n🚗 شامل الاستقبال والتوصيل\n🗺️ شامل جولات سياحية",
        price: "5300 ريال",
        image: "/lovable-uploads/c4110423-e10f-4a24-bef0-d158eb12a725.png"
      },
      {
        title: "شمال تركيا",
        description: "🌍 طرابزون - ازنقول\n⏱️ 10 أيام\n🏨 فنادق 5 نجوم\n🥐 شامل الإفطار لشخصين\n💰 شامل الضريبة\n🚗 شامل الاستقبال والتوصيل",
        price: "7300 ريال",
        image: "/lovable-uploads/bc9486a9-42c2-4435-b658-42f6e4c28225.png"
      },
      {
        title: "باكج جورجيا",
        description: "🌍 تبليسي - برجومي - باتومي\n⏱️ 10 أيام\n🏨 فنادق 5 نجوم\n🥐 شامل الإفطار\n💰 شامل الضريبة\n🚗 شامل الاستقبال والتوصيل\n🗺️ شامل جولات سياحية",
        price: "5600 ريال",
        image: "/lovable-uploads/22ccb1fe-56e7-4207-8638-bfb0a6d7aff1.png"
      },
      {
        title: "باكج ارمينيا",
        description: "🌍 يريفان - بحيرة سيفان\n⏱️ 7 أيام\n🏨 فنادق 5 نجوم\n🥐 شامل الإفطار\n💰 شامل الضريبة\n🚗 شامل الاستقبال والتوصيل\n🗺️ شامل جولات سياحية",
        price: "6000 ريال",
        image: "/lovable-uploads/c38e7230-873f-4dbf-8262-0edfecc49f10.png"
      },
      {
        title: "باكج البانيا",
        description: "🌍 تيرانا - الريفيرا الألبانية\n⏱️ 10 أيام\n🏨 فنادق 5 نجوم\n🥐 شامل الإفطار\n💰 شامل الضريبة\n🚗 شامل الاستقبال والتوصيل\n🗺️ شامل جولات سياحية",
        price: "5250 ريال",
        image: "/lovable-uploads/4d70bc9f-eb6c-4d82-b6eb-87794e378042.png"
      },
      {
        title: "باكج صربيا",
        description: "🌍 بلغراد - نوفي ساد\n⏱️ 8 أيام\n🏨 فنادق 5 نجوم\n🥐 شامل الإفطار لشخصين\n💰 شامل الضريبة\n🚗 شامل الاستقبال والتوصيل",
        price: "5050 ريال",
        image: "/lovable-uploads/a28f8088-1869-4337-bfc4-245b9c3c9e03.png"
      }
    ]
  }
};

