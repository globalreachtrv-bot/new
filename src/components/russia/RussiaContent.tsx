
export interface RussiaContent {
  title: string;
  description: string;
  features: string[];
  hotels: RussiaHotel[];
  formLabels: {
    name: string;
    people: string;
    date: string;
    mobile: string;
    email: string;
    submit: string;
  };
}

export interface RussiaHotel {
  title: string;
  stars: number;
  description: string;
  price: string;
  images: string[];
}

export const getRussiaContent = (isEnglish: boolean): RussiaContent => {
  return isEnglish ? englishContent : arabicContent;
};

const englishContent: RussiaContent = {
  title: "10-Day Russia Package",
  description: "Discover the rich history and architectural marvels of Russia",
  features: [
    "Private airport transfers",
    "5-star historic hotels",
    "Daily gourmet breakfast",
    "Exclusive guided tours"
  ],
  hotels: [
    {
      title: "Package 1",
      stars: 5,
      description: "Airport pickup and drop-off\nNational Hotel Moscow Red Square\nCrown Hotel St. Petersburg\nBreakfast for two\nRound-trip train tickets\n\n7520 SAR",
      price: "$220/night",
      images: ["/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"]
    },
    {
      title: "Package 2",
      stars: 5,
      description: "Moscow - St. Petersburg\n\nAirport pickup and drop-off\nMercure Arbat Moscow Hotel\nHotel Liga St. Petersburg\nBreakfast for two\nRound-trip train tickets\n\n8600 SAR",
      price: "$210/night",
      images: ["/lovable-uploads/f34412be-acb1-4d2e-ad82-778a8459d0f5.png"]
    },
    {
      title: "Package 3",
      stars: 5,
      description: "Sochi - Moscow - St. Petersburg = 13 days\n\nAirport pickup and drop-off\nSochi Hotel\nProsko Moscow Hotel\nOnyx Hotel St. Petersburg\nBreakfast for two\nRound-trip train tickets\nDomestic flights\n\n12300 SAR",
      price: "$230/night",
      images: ["/lovable-uploads/366d198f-9af6-40eb-bf53-d77b8c0787af.png"]
    }
  ],
  formLabels: {
    name: "Full Name",
    people: "Number of People",
    date: "Travel Date",
    mobile: "Mobile Number",
    email: "Email (Optional)",
    submit: "Book Now"
  }
};

const arabicContent: RussiaContent = {
  title: "باقة روسيا - 10 أيام",
  description: "اكتشف التاريخ الغني والروائع المعمارية لروسيا",
  features: [
    "نقل خاص من المطار",
    "فنادق تاريخية 5 نجوم",
    "إفطار فاخر يومياً",
    "جولات حصرية مع مرشدين"
  ],
  hotels: [
    {
      title: "باكج 1",
      stars: 5,
      description: "موسكو - سانت بطرسبرغ\n\nاستقبال و توصيل\n\nفندق ناشيونال موسكو الساحة الحمرا\n\nفندق كراون سانت بطرسبرغ\n\nافطار لشخصين\n\nتذاكر قطار ذهاب وعودة\n\n7520/ريال",
      price: "$220/ليلة",
      images: ["/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"]
    },
    {
      title: "باكج 2",
      stars: 5,
      description: "موسكو - سانت بطرسبرغ\n\nاستقبال و توصيل \nفندق ميركيور أربات موسكفا موسكو \nHotel Liga St. Petersburg\nافطار لشخصين\nتذاكر قطار ذهاب وعودة \n\n8600/ريال",
      price: "$210/ليلة",
      images: ["/lovable-uploads/f34412be-acb1-4d2e-ad82-778a8459d0f5.png"]
    },
    {
      title: "باكج 3",
      stars: 5,
      description: "سوشي -  موسكو - سانت بطرسبرغ = 13 يوم\n\nاستقبال و توصيل \nفندق سوشي \nفندق بروسكو موسكو \nفندق أونيكس سانت بطرسبرغ\nافطار لشخصين\nتذاكر قطار ذهاب وعوده\nطيران دخلي \n\n12300/ريال",
      price: "$230/ليلة",
      images: ["/lovable-uploads/366d198f-9af6-40eb-bf53-d77b8c0787af.png"]
    }
  ],
  formLabels: {
    name: "الاسم الكامل",
    people: "عدد الأشخاص",
    date: "تاريخ السفر",
    mobile: "رقم الجوال",
    email: "البريد الإلكتروني (اختياري)",
    submit: "احجز الآن"
  }
};
