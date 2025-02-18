
export const getGeneralContent = (isEnglish: boolean) => ({
  hero: {
    title: isEnglish ? "Discover the World with Us" : "اكتشف العالم معنا",
    subtitle: isEnglish 
      ? "We provide comprehensive travel services for an unforgettable journey"
      : "نقدم لك خدمات سفر متكاملة لتستمتع برحلة لا تُنسى"
  },
  contact: {
    title: isEnglish ? "Contact Us" : "تواصل معنا",
    subtitle: isEnglish 
      ? "We're here to help you plan your next trip"
      : "نحن هنا لمساعدتك في تخطيط رحلتك القادمة",
    button: isEnglish ? "Contact Us" : "اتصل بنا",
    whatsapp: isEnglish ? "Chat with us on WhatsApp" : "راسلنا عبر الواتساب"
  }
});
