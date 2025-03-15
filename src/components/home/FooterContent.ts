
export const getFooterContent = (isEnglish: boolean) => {
  // Always return Arabic content
  return {
    copyright: "© جميع الحقوق محفوظة لوكالة فرسان نجد للسفر والسياحة 2025",
    terms: "الشروط والأحكام",
    about: "من نحن",
    altText: "شعارات الوزارات وهيئات السفر",
    contactUs: "تواصل معنا",
    importantPages: "صفحات تهمك",
    featuredDestinations: "وجهات مميزة",
    home: "الرئيسية",
    services: "خدماتنا",
    packages: "باكجات سياحية",
    destinations: {
      russia: "روسيا",
      mauritius: "موريشيوس",
      thailand: "تايلند",
      poland: "بولندا",
      malaysia: "ماليزيا"
    }
  };
};
