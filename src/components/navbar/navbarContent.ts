
import { NavbarContent } from "@/types/admin";

// الإعدادات التي تعرض في القائمة العلوية
export const navbarContent: NavbarContent = {
  en: {
    destinations: [
      { name: "تركيا", link: "/package" },
      { name: "مصر", link: "/cairo-hotels" },
      { name: "القوقاز", link: "/caucasus-packages" },
      { name: "جورجيا", link: "/georgia-packages" },
      { name: "بريطانيا", link: "/england-scotland-packages" },
      { name: "تايلاند", link: "/thailand-packages" },
      { name: "ماليزيا", link: "/malaysia-packages" }
    ],
    services: [
      { name: "حجز طيران", description: "احجز رحلتك معنا" },
      { name: "خدمات التأشيرة", description: "احصل على تأشيرتك بسهولة", link: "/visas" },
      { name: "تأجير سيارات", description: "استأجر سيارة لرحلتك", link: "/cars" },
      { name: "حجز فنادق", description: "احجز إقامتك" },
      { name: "باقات سياحية", description: "استكشف باقاتنا السياحية", link: "/package" }
    ],
    specialOffers: [
      { name: "باريس", description: "استكشف مدينة الحب", link: "/paris-offer" },
      { name: "لندن", description: "اكتشف العاصمة البريطانية", link: "/london-tour" },
      { name: "موسكو", description: "تعرف على الثقافة الروسية", link: "/moscow-offers" },
      { name: "موريشيوس", description: "استرخِ على الشواطئ الاستوائية", link: "/mauritius-magic" }
    ]
  },
  ar: {
    destinations: [
      { name: "تركيا", link: "/package" },
      { name: "مصر", link: "/cairo-hotels" },
      { name: "القوقاز", link: "/caucasus-packages" },
      { name: "جورجيا", link: "/georgia-packages" },
      { name: "بريطانيا", link: "/england-scotland-packages" },
      { name: "تايلاند", link: "/thailand-packages" },
      { name: "ماليزيا", link: "/malaysia-packages" }
    ],
    services: [
      { name: "حجز طيران", description: "احجز رحلتك معنا" },
      { name: "خدمات التأشيرة", description: "احصل على تأشيرتك بسهولة", link: "/visas" },
      { name: "تأجير سيارات", description: "استأجر سيارة لرحلتك", link: "/cars" },
      { name: "حجز فنادق", description: "احجز إقامتك" },
      { name: "باقات سياحية", description: "استكشف باقاتنا السياحية", link: "/package" }
    ],
    specialOffers: [
      { name: "باريس", description: "استكشف مدينة الحب", link: "/paris-offer" },
      { name: "لندن", description: "اكتشف العاصمة البريطانية", link: "/london-tour" },
      { name: "موسكو", description: "تعرف على الثقافة الروسية", link: "/moscow-offers" },
      { name: "موريشيوس", description: "استرخِ على الشواطئ الاستوائية", link: "/mauritius-magic" }
    ]
  }
};

export default navbarContent;
