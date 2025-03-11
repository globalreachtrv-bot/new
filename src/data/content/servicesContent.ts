
export const getServicesContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Our Services" : "خدماتنا",
  hotel: {
    title: isEnglish ? "Special Requests" : "طلبات خاصة",
    desc: isEnglish 
      ? "Marbella Villas - Resorts - Country Houses - Cottages"
      : "فلل ماربيا - منتجعات - بيوت ريفيه - كوخ",
    image: "/lovable-uploads/0f0d52e7-a892-43ea-9f09-3a9ed97c87e2.png"
  },
  flight: {
    title: isEnglish ? "Cruise Trips" : "رحلات كروز",
    desc: isEnglish 
      ? "Enjoy a luxury cruise between worlds of beauty and luxury"
      : "استمتع برحلة بحرية فاخرة بين عوالم الجمال والرفاهية",
    image: "/lovable-uploads/2b55feb6-6c46-4a69-9cfa-5ea98ace2f73.png"
  },
  visa: {
    title: isEnglish ? "Visas" : "التأشيرات",
    desc: isEnglish 
      ? "We help you obtain travel visas easily"
      : "نساعدك في الحصول على تأشيرات السفر بسهولة",
    image: "/lovable-uploads/2c21f613-1c30-43b4-a5a2-01fc856612e1.png"
  },
  car: {
    title: isEnglish ? "Car Rental" : "تأجير السيارات",
    desc: isEnglish 
      ? "Rent your favorite car anywhere in the world"
      : "استأجر سيارتك المفضلة في أي مكان حول العالم",
    image: "/lovable-uploads/a4311665-4088-4ac0-a7cb-2ac465274733.png"
  },
  package: {
    title: isEnglish ? "Travel Packages" : "الباقات السياحية",
    desc: isEnglish 
      ? "Travel packages to Turkey - Bosnia and Herzegovina - Azerbaijan - Albania - Serbia - Georgia - Armenia"
      : "باقات سفر تركيا - البوسنة والهرسك - اذربيجان - البانيا - صربيا - جورجيا - ارمينيا",
    image: "/lovable-uploads/df340693-3e54-4a39-b8e2-b208d98e8565.png"
  }
});
