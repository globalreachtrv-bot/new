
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
        description: "8 days in Sarajevo\nMelek Regency Hotel - 5 stars\nBreakfast included for 2 persons\nAirport pickup included",
        price: "Starting from $1,733",
        image: "public/lovable-uploads/1c5c693b-4aaa-4c2f-aec8-e388aaa222b5.png"
      },
      {
        title: "Istanbul Package - 10 Days",
        description: "Istanbul - Bursa\n4-star hotels\nBreakfast included for 2 persons\nAirport transfers\nDaily touristic tours",
        price: "Starting from $2,293",
        image: "public/lovable-uploads/e27ae549-46d6-47c5-b97a-0719236febed.png"
      },
      {
        title: "Azerbaijan Package - 7 Days",
        description: "Baku - Gabala\n5-star hotels\nBreakfast included for 2 persons\nAirport transfers\nDaily touristic tours",
        price: "Starting from $1,413",
        image: "public/lovable-uploads/ff0db945-2e38-4100-b4df-6cd55d5683ed.png"
      },
      {
        title: "Northern Turkey",
        description: "Trabzon - Uzungol\n10 days\n5-star hotels\nBreakfast included for 2 persons\nAirport pickup included",
        price: "Starting from $1,947",
        image: "public/lovable-uploads/8b78dcc6-91d5-4f3e-8059-487413c2c288.png"
      },
      {
        title: "Georgia Package",
        description: "Tbilisi - Borjomi - Batumi\n10 days\n5-star hotels\nBreakfast included for 2 persons\nAirport transfers\nGuided tours",
        price: "Starting from $1,500",
        image: "public/lovable-uploads/38813c05-c2be-4bb8-94df-22b0722bec13.png"
      },
      {
        title: "Armenia Package",
        description: "Yerevan & Lake Sevan\n7 days\n5-star hotels with breakfast\nAirport transfers\nGuided tours",
        price: "Starting from $1,600",
        image: "public/lovable-uploads/5f204faa-a87d-4073-9ac1-52d6fa84ee02.png"
      },
      {
        title: "Albania Package",
        description: "Tirana & Albanian Riviera\n10 days\n4-star hotels\nBreakfast included\nAirport transfers\nDaily touristic tours",
        price: "Starting from $1,400",
        image: "public/lovable-uploads/51f88416-f330-4949-a2a3-3881ede39d60.png"
      },
      {
        title: "Serbia Package",
        description: "Belgrade & Novi Sad\n8 days\n4-star hotels with breakfast\nAirport transfers\nGuided tours",
        price: "Starting from $1,350",
        image: "public/lovable-uploads/230d9da4-79a0-4e41-9ad8-874e87963c58.png"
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
        description: "8 أيام بين سراييفو\nفندق ملك رجنسي ⭐⭐⭐⭐⭐\nمع الافطار لشخصين\nسياره استلام من المطار",
        price: "ابتداء من 6500 ريال",
        image: "public/lovable-uploads/1c5c693b-4aaa-4c2f-aec8-e388aaa222b5.png"
      },
      {
        title: "باكج اسطنبول 10 ايام",
        description: "اسطنبول - بورصه\nفنادق 4 نجوم\nمع الافطار لشخصين\nاستقبال وتوديع\nجولات سياحيه يومية",
        price: "ابتداء من 8600 ريال",
        image: "public/lovable-uploads/e27ae549-46d6-47c5-b97a-0719236febed.png"
      },
      {
        title: "باكج اذربيجان 7 ايام",
        description: "باكو - قبالا\nفنادق 5 نجوم\nمع الافطار لشخصين\nاستقبال وتوديع\nجولات سياحيه يومية",
        price: "ابتداء من 5300 ريال",
        image: "public/lovable-uploads/ff0db945-2e38-4100-b4df-6cd55d5683ed.png"
      },
      {
        title: "شمال تركيا",
        description: "طربزون - ازنقول\n10 ايام\nفنادق 5 نجوم\nمع الافطار لشخصين\nسياره استلام من المطار",
        price: "ابتداء من 7300 ريال",
        image: "public/lovable-uploads/8b78dcc6-91d5-4f3e-8059-487413c2c288.png"
      },
      {
        title: "باكج جورجيا",
        description: "تبليسي - برجومي - وباتومي\n10 ايام\nفنادق 5 نجوم\nمع الافطار لشخصين\nاستقبال وتوديع\nجولات سياحية مع مرشد",
        price: "ابتداء من 5600 ريال",
        image: "public/lovable-uploads/38813c05-c2be-4bb8-94df-22b0722bec13.png"
      },
      {
        title: "باكج ارمينيا",
        description: "يريفان وبحيرة سيفان\n7 أيام\nفنادق 5 نجوم مع الافطار\nشامل الاستقبال والتوديع\nشامل جولات سياحية",
        price: "ابتداء من 6000 ريال",
        image: "public/lovable-uploads/5f204faa-a87d-4073-9ac1-52d6fa84ee02.png"
      },
      {
        title: "باكج البانيا",
        description: "تيرانا والريفيرا الألبانية\n10 أيام\nفنادق 4 نجوم\nالافطار\nشامل الاستقبال والتوديع\nشامل جولات سياحية",
        price: "ابتداء من 5250 ريال",
        image: "public/lovable-uploads/51f88416-f330-4949-a2a3-3881ede39d60.png"
      },
      {
        title: "باكج صربيا",
        description: "بلغراد ونوفي ساد\n8 أيام\nفنادق 4 نجوم مع الافطار\nشامل الاستقبال والتوديع\nشامل جولات سياحية",
        price: "ابتداء من 5050 ريال",
        image: "public/lovable-uploads/230d9da4-79a0-4e41-9ad8-874e87963c58.png"
      }
    ]
  }
};
