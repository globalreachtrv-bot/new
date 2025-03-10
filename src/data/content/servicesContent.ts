
export const getServicesContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Our Services" : "خدماتنا",
  hotel: {
    title: isEnglish ? "Special Requests" : "طلبات خاصة",
    desc: isEnglish 
      ? "Marbella Villas - Resorts - Country Houses - Cottages"
      : "فلل ماربيا - منتجعات - بيوت ريفيه - كوخ"
  },
  flight: {
    title: isEnglish ? "Cruise Trips" : "رحلات كروز",
    desc: isEnglish 
      ? "Enjoy a luxury cruise between worlds of beauty and luxury"
      : "استمتع برحلة بحرية فاخرة بين عوالم الجمال والرفاهية"
  },
  visa: {
    title: isEnglish ? "Visas" : "التأشيرات",
    desc: isEnglish 
      ? "We help you obtain travel visas easily"
      : "نساعدك في الحصول على تأشيرات السفر بسهولة"
  },
  car: {
    title: isEnglish ? "Car Rental" : "تأجير السيارات",
    desc: isEnglish 
      ? "Rent your favorite car anywhere in the world"
      : "استأجر سيارتك المفضلة في أي مكان حول العالم"
  },
  package: {
    title: isEnglish ? "Travel Packages" : "الباقات السياحية",
    desc: isEnglish 
      ? "Complete travel packages including flights, hotels, and activities"
      : "باقات سفر تركيا - البوسنة والهرسك - اذربيجان - البانيا - صربيا - جورجيا - ارمينيا"
  }
});
