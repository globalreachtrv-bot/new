
import { CalendarDays, Users, Ship, Timer, Utensils, Waves } from "lucide-react";

export const cruiseContent = {
  en: {
    title: "Mediterranean Sea Cruise - Princess Cruises",
    subtitle: "7 Nights Barcelona Cruise Package",
    description: "Experience the beauty of the Mediterranean Sea with Princess Cruises, departing from Barcelona. This 7-night cruise offers luxurious accommodations, fine dining, and unforgettable entertainment.",
    features: [
      { icon: CalendarDays, text: "7 Nights" },
      { icon: Users, text: "2 Persons" },
      { icon: Ship, text: "Princess Cruises" },
      { icon: Timer, text: "Full Board" },
      { icon: Utensils, text: "All Meals Included" },
      { icon: Waves, text: "Mediterranean Route" }
    ],
    prices: [
      { type: "Inside Cabin", price: "Starting from SAR 9,888 for two" },
      { type: "Outside Cabin", price: "Starting from SAR 10,333 for two" },
      { type: "Balcony Cabin", price: "Starting from SAR 13,777 for two" }
    ],
    includes: [
      "7 nights accommodation on board",
      "All meals in main dining venues",
      "Entertainment programs",
      "Access to ship facilities",
      "Port charges and taxes"
    ],
    excludes: [
      "Flights to Barcelona",
      "Travel insurance",
      "Shore excursions",
      "Spa treatments",
      "Specialty dining venues"
    ],
    buttonText: "Book Now",
    itinerary: [
      { day: "Day 1", location: "Barcelona, Spain" },
      { day: "Day 2", location: "At Sea" },
      { day: "Day 3", location: "Gibraltar" },
      { day: "Day 4", location: "At Sea" },
      { day: "Day 5", location: "Marseille (Provence), France" },
      { day: "Day 6", location: "Genoa, Italy" },
      { day: "Day 7", location: "La Spezia (Florence/Pisa), Italy" },
      { day: "Day 8", location: "Civitavecchia (Rome), Italy" }
    ]
  },
  ar: {
    title: "كروز البحر المتوسط - برنسيس كروزس",
    subtitle: "7 ليالي كروز برشلونة",
    description: "استمتع بجمال البحر الأبيض المتوسط مع برنسيس كروزس، انطلاقاً من برشلونة. يقدم هذا الكروز لمدة 7 ليالي إقامة فاخرة وتجربة طعام راقية وترفيه لا يُنسى.",
    features: [
      { icon: CalendarDays, text: "7 ليالي" },
      { icon: Users, text: "شخصين" },
      { icon: Ship, text: "برنسيس كروزس" },
      { icon: Timer, text: "إقامة كاملة" },
      { icon: Utensils, text: "جميع الوجبات مشمولة" },
      { icon: Waves, text: "مسار البحر المتوسط" }
    ],
    prices: [
      { type: "كابينة داخلية", price: "تبدأ من 9,888 ريال للشخصين" },
      { type: "كابينة خارجية", price: "تبدأ من 10,333 ريال للشخصين" },
      { type: "كابينة مع شرفة", price: "تبدأ من 13,777 ريال للشخصين" }
    ],
    includes: [
      "إقامة 7 ليالي على متن السفينة",
      "جميع الوجبات في المطاعم الرئيسية",
      "برامج الترفيه",
      "استخدام مرافق السفينة",
      "رسوم الموانئ والضرائب"
    ],
    excludes: [
      "تذاكر الطيران إلى برشلونة",
      "التأمين على السفر",
      "الرحلات البرية",
      "علاجات السبا",
      "المطاعم المتخصصة"
    ],
    buttonText: "احجز الآن",
    itinerary: [
      { day: "اليوم الأول", location: "برشلونة، إسبانيا" },
      { day: "اليوم الثاني", location: "يوم في البحر" },
      { day: "اليوم الثالث", location: "جبل طارق" },
      { day: "اليوم الرابع", location: "يوم في البحر" },
      { day: "اليوم الخامس", location: "مرسيليا (بروفانس)، فرنسا" },
      { day: "اليوم السادس", location: "جنوة، إيطاليا" },
      { day: "اليوم السابع", location: "لا سبيتسيا (لزيارة فلورنسا/بيزا)، إيطاليا" },
      { day: "اليوم الثامن", location: "تشيفيتافيكيا (لزيارة روما)، إيطاليا" }
    ]
  }
};
