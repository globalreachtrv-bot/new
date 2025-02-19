
import { CalendarDays, Users, Ship, Timer, Utensils, Waves } from "lucide-react";

export const italyCruiseContent = {
  en: {
    title: "Italy Cruise - Eastern Cruise",
    subtitle: "7 Nights Mediterranean - Eastern Cruise",
    description: "Embark on a luxurious journey through the Mediterranean, departing from Rome (Civitavecchia), Italy. Experience breath-taking views, rich culture, and unforgettable moments.",
    features: [
      { icon: CalendarDays, text: "7 Nights" },
      { icon: Users, text: "2 Persons" },
      { icon: Ship, text: "Eastern Cruise" },
      { icon: Timer, text: "Full Board" },
      { icon: Utensils, text: "All Meals Included" },
      { icon: Waves, text: "Mediterranean Route" }
    ],
    prices: [
      { type: "Inside Cabin", price: "Starting from SAR 10,095 for two" },
      { type: "Outside Cabin", price: "Starting from SAR 10,500 for two" },
      { type: "Balcony Cabin", price: "Starting from SAR 11,250 for two" }
    ],
    includes: [
      "7 nights accommodation on board",
      "All meals in main dining venues",
      "Entertainment programs",
      "Access to ship facilities",
      "Port charges and taxes"
    ],
    excludes: [
      "Flights to Rome",
      "Travel insurance",
      "Shore excursions",
      "Spa treatments",
      "Specialty dining venues"
    ],
    buttonText: "Book Now",
    itinerary: [
      { day: "Day 1", location: "Rome (Civitavecchia), Italy" },
      { day: "Day 2", location: "At Sea" },
      { day: "Day 3", location: "Santorini (Thira), Greece" },
      { day: "Day 4", location: "Ephesus, Turkey" },
      { day: "Day 5", location: "Mykonos, Greece" },
      { day: "Day 6", location: "At Sea" },
      { day: "Day 7", location: "Naples, Italy" },
      { day: "Day 8", location: "Rome (Civitavecchia), Italy" }
    ]
  },
  ar: {
    title: "كروز من إيطاليا - Eastern Cruise",
    subtitle: "7 ليالي في البحر المتوسط - الكروز الشرقي",
    description: "انطلق في رحلة فاخرة عبر البحر المتوسط، انطلاقاً من روما (تشيفيتافيكيا)، إيطاليا. استمتع بمناظر خلابة، وثقافة غنية، ولحظات لا تُنسى.",
    features: [
      { icon: CalendarDays, text: "7 ليالي" },
      { icon: Users, text: "شخصين" },
      { icon: Ship, text: "الكروز الشرقي" },
      { icon: Timer, text: "إقامة كاملة" },
      { icon: Utensils, text: "جميع الوجبات مشمولة" },
      { icon: Waves, text: "مسار البحر المتوسط" }
    ],
    prices: [
      { type: "كابينة داخلية", price: "تبدأ من 10,095 ريال للشخصين" },
      { type: "كابينة خارجية", price: "تبدأ من 10,500 ريال للشخصين" },
      { type: "كابينة مع شرفة", price: "تبدأ من 11,250 ريال للشخصين" }
    ],
    includes: [
      "إقامة 7 ليالي على متن السفينة",
      "جميع الوجبات في المطاعم الرئيسية",
      "برامج الترفيه",
      "استخدام مرافق السفينة",
      "رسوم الموانئ والضرائب"
    ],
    excludes: [
      "تذاكر الطيران إلى روما",
      "التأمين على السفر",
      "الرحلات البرية",
      "علاجات السبا",
      "المطاعم المتخصصة"
    ],
    buttonText: "احجز الآن",
    itinerary: [
      { day: "اليوم الأول", location: "روما (تشيفيتافيكيا)، إيطاليا" },
      { day: "اليوم الثاني", location: "في البحر" },
      { day: "اليوم الثالث", location: "سانتوريني، اليونان" },
      { day: "اليوم الرابع", location: "أفسس، تركيا" },
      { day: "اليوم الخامس", location: "ميكونوس، اليونان" },
      { day: "اليوم السادس", location: "في البحر" },
      { day: "اليوم السابع", location: "نابولي، إيطاليا" },
      { day: "اليوم الثامن", location: "روما (تشيفيتافيكيا)، إيطاليا" }
    ]
  }
};
