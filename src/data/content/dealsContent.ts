
export const getHotDealsContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Deal Of Month" : "عرض الشهر",
  packages: [
    {
      title: isEnglish ? "Egyptian Nights" : "ليالي مصر",
      price: isEnglish ? "Starting from 2,926 SAR" : "تبدأ من 2,926 ريال",
      description: isEnglish ? 
        "5 days\nThe best hotels in Cairo\nThe best resorts in Sharm El Sheikh\nThe best North Coast resorts\nBreakfast included" : 
        "5 أيام\nأفضل فنادق القاهرة\nأفضل منتجعات شرم الشيخ\nمنتجعات الساحل الشمالي\nشامل الافطار",
      image: "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
      link: "/cairo-hotels"
    },
    {
      title: isEnglish ? "The Beauty of Moscow" : "جمال موسكو",
      price: isEnglish ? "Starting from 2,562 SAR" : "تبدأ من 2,562 ريال",
      description: isEnglish ? "8 days\nSelected hotels\nFeatured hotels\nBreakfast included\nTax included" : "8 أيام\nفنادق مختارة\nفنادق مميزة\nإفطار مجاني\nشامل الضريبة",
      image: "https://images.unsplash.com/photo-1513326738677-b964603b136d",
      link: "/moscow-offers"
    },
    {
      title: isEnglish ? "The Romance of Paris" : "رومانسية باريس",
      price: isEnglish ? "Starting from 4,414 SAR" : "تبدأ من 4,414 ريال",
      description: isEnglish ? "5 days\nSelected hotels\nPrivate location\nBreakfast included\nTax included" : "5 أيام\nفنادق مختارة\nموقع خاص\nإفطار مجاني\nشامل الضريبة",
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114",
      link: "/paris-offer"
    },
    {
      title: isEnglish ? "The Joy of London" : "متعة لندن",
      price: isEnglish ? "Starting from 4,249 SAR" : "تبدأ من 4,249 ريال",
      description: isEnglish ? "7 days\nSelected hotels\nDistinctive hotels\nBreakfast included\nTax included" : "7 أيام\nفنادق مختارة\nفنادق مميزة\nإفطار مجاني\nشامل الضريبة",
      image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
      link: "/london-tour"
    }
  ]
});
