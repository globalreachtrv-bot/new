
export const getFooterContent = (isEnglish: boolean) => {
  const content = {
    en: {
      copyright: "© 2025 All rights reserved to Fursan Najd Travel & Tourism",
      terms: "Terms & Conditions",
      about: "About Us",
      altText: "Ministry and Travel Authority Logos",
      contactUs: "Contact Us",
      importantPages: "Important Pages",
      featuredDestinations: "Featured Destinations",
      home: "Home",
      services: "Our Services",
      packages: "Tourism Packages",
      destinations: {
        russia: "Russia",
        mauritius: "Mauritius",
        thailand: "Thailand",
        poland: "Poland",
        malaysia: "Malaysia"
      }
    },
    ar: {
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
    }
  };

  return isEnglish ? content.en : content.ar;
};
