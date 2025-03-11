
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
        description: "- Airport pickup & drop-off\n- Hotels: 5 stars\n- Breakfast included for 2 persons\n- Guided tours included\n- Tour guide available\n- Taxes included",
        price: "Starting from $1,733",
        image: "/lovable-uploads/331982b4-c45f-4e62-8a68-48351f1377f7.png"
      },
      {
        title: "Istanbul Package - 10 Days",
        description: "- Airport transfers included\n- Hotels: 5 stars\n- Breakfast included for 2 persons\n- Guided tours included\n- Tour guide available\n- Transportation to Bursa included\n- Private car with driver",
        price: "Starting from $2,293",
        image: "/lovable-uploads/ce73e4c2-60c9-4521-81a6-a40bf33f59e1.png"
      },
      {
        title: "Azerbaijan Package - 7 Days",
        description: "- Airport transfers included\n- Hotels: 5 stars\n- Breakfast included for 2 persons\n- Guided tours included\n- Tour guide available\n- Taxes included",
        price: "Starting from $1,413",
        image: "/lovable-uploads/c4110423-e10f-4a24-bef0-d158eb12a725.png"
      },
      {
        title: "Northern Turkey",
        description: "- Airport pickup & drop-off\n- Hotels: 5 stars\n- Breakfast included for 2 persons\n- Guided tours included\n- Tour guide available\n- Taxes included",
        price: "Starting from $1,947",
        image: "/lovable-uploads/bc9486a9-42c2-4435-b658-42f6e4c28225.png"
      },
      {
        title: "Georgia Package",
        description: "- Airport transfers included\n- Hotels: 5 stars\n- Breakfast included for 2 persons\n- Guided tours included\n- Tour guide available\n- Taxes included",
        price: "Starting from $1,500",
        image: "/lovable-uploads/22ccb1fe-56e7-4207-8638-bfb0a6d7aff1.png"
      },
      {
        title: "Armenia Package",
        description: "- Airport transfers included\n- Hotels: 5 stars\n- Breakfast included for 2 persons\n- Guided tours included\n- Tour guide available\n- Taxes included",
        price: "Starting from $1,600",
        image: "/lovable-uploads/c38e7230-873f-4dbf-8262-0edfecc49f10.png"
      },
      {
        title: "Albania Package",
        description: "- Airport transfers included\n- Hotels: 5 stars\n- Breakfast included for 2 persons\n- Guided tours included\n- Tour guide available\n- Taxes included",
        price: "Starting from $1,400",
        image: "/lovable-uploads/4d70bc9f-eb6c-4d82-b6eb-87794e378042.png"
      },
      {
        title: "Serbia Package",
        description: "- Airport pickup & drop-off\n- Hotels: 5 stars\n- Breakfast included for 2 persons\n- Guided tours included\n- Tour guide available\n- Taxes included",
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
        description: "- الاستقبال والتوصيل\n- الفنادق: 5 نجوم\n- يشمل الإفطار لشخصين\n- يشمل جولات سياحية\n- مرشد سياحي\n- يشمل الضريبة",
        price: "6500 ريال",
        image: "/lovable-uploads/331982b4-c45f-4e62-8a68-48351f1377f7.png"
      },
      {
        title: "باكج اسطنبول 10 ايام",
        description: "- الاستقبال والتوصيل\n- الفنادق: 5 نجوم\n- يشمل الإفطار لشخصين\n- يشمل جولات سياحية\n- مرشد سياحي\n- يشمل التنقل الى بورصه\n- سيارة مع سائق",
        price: "8600 ريال",
        image: "/lovable-uploads/ce73e4c2-60c9-4521-81a6-a40bf33f59e1.png"
      },
      {
        title: "باكج اذربيجان 7 ايام",
        description: "- الاستقبال والتوصيل\n- الفنادق: 5 نجوم\n- يشمل الإفطار لشخصين\n- يشمل جولات سياحية\n- مرشد سياحي\n- يشمل الضريبة",
        price: "5300 ريال",
        image: "/lovable-uploads/c4110423-e10f-4a24-bef0-d158eb12a725.png"
      },
      {
        title: "شمال تركيا",
        description: "- الاستقبال والتوصيل\n- الفنادق: 5 نجوم\n- يشمل الإفطار لشخصين\n- يشمل جولات سياحية\n- مرشد سياحي\n- يشمل الضريبة",
        price: "7300 ريال",
        image: "/lovable-uploads/bc9486a9-42c2-4435-b658-42f6e4c28225.png"
      },
      {
        title: "باكج جورجيا",
        description: "- الاستقبال والتوصيل\n- الفنادق: 5 نجوم\n- يشمل الإفطار لشخصين\n- يشمل جولات سياحية\n- مرشد سياحي\n- يشمل الضريبة",
        price: "5600 ريال",
        image: "/lovable-uploads/22ccb1fe-56e7-4207-8638-bfb0a6d7aff1.png"
      },
      {
        title: "باكج ارمينيا",
        description: "- الاستقبال والتوصيل\n- الفنادق: 5 نجوم\n- يشمل الإفطار لشخصين\n- يشمل جولات سياحية\n- مرشد سياحي\n- يشمل الضريبة",
        price: "6000 ريال",
        image: "/lovable-uploads/c38e7230-873f-4dbf-8262-0edfecc49f10.png"
      },
      {
        title: "باكج البانيا",
        description: "- الاستقبال والتوصيل\n- الفنادق: 5 نجوم\n- يشمل الإفطار لشخصين\n- يشمل جولات سياحية\n- مرشد سياحي\n- يشمل الضريبة",
        price: "5250 ريال",
        image: "/lovable-uploads/4d70bc9f-eb6c-4d82-b6eb-87794e378042.png"
      },
      {
        title: "باكج صربيا",
        description: "- الاستقبال والتوصيل\n- الفنادق: 5 نجوم\n- يشمل الإفطار لشخصين\n- يشمل جولات سياحية\n- مرشد سياحي\n- يشمل الضريبة",
        price: "5050 ريال",
        image: "/lovable-uploads/a28f8088-1869-4337-bfc4-245b9c3c9e03.png"
      }
    ]
  }
};
