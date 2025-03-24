
export const getServicesContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Our Services" : "خدماتنا",
  hotel: {
    title: isEnglish ? "Special Requests" : "طلبات خاصة",
    desc: isEnglish 
      ? "Marbella Villas - Resorts - Country Houses - Cottages"
      : "فلل ماربيا - منتجعات - بيوت ريفيه - كوخ",
    image: "/lovable-uploads/617b5d93-d509-4ed2-ad63-77cfe55a110c.png"
  },
  featuredHotels: {
    title: isEnglish ? "Featured Hotels" : "فنادق مميزه",
    desc: isEnglish 
      ? "Hotels in Mecca, Medina, Istanbul, Dubai"
      : "فنادق مميزه في تركيا\nاسطنبول - طرابزون - بورصة",
    image: "/lovable-uploads/d4b55e14-75ea-4967-aa62-40d520deb5ae.png"
  },
  flight: {
    title: isEnglish ? "Cruise Trips" : "رحلات كروز",
    desc: isEnglish 
      ? "Enjoy a luxury cruise between worlds of beauty and luxury"
      : "استمتع برحلة بحرية فاخرة بين عوالم الجمال والرفاهية",
    image: "/lovable-uploads/3634e088-af4e-4e16-bb46-d5ccfc3a375a.png"
  },
  visa: {
    title: isEnglish ? "Visas" : "التأشيرات",
    desc: isEnglish 
      ? "We help you obtain travel visas easily"
      : "نساعدك في الحصول على تأشيرات السفر بسهولة",
    image: "/lovable-uploads/918d55bc-8fbc-4df6-82a4-55cae99eac1c.png"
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
      ? "America, Europe, Africa, Safari packages, and worldwide travel packages"
      : "باكجات: امريكا ,اوربا , افريقيا ,باقات سفاري  , باكجات حول العالم",
    image: "/lovable-uploads/df340693-3e54-4a39-b8e2-b208d98e8565.png"
  }
});
