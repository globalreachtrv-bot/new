
export const getHotDealsContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Deal Of Month" : "عرض الشهر",
  packages: [
    {
      title: isEnglish ? "Cairo Nights" : "ليالي القاهرة",
      price: isEnglish ? "5,000 SAR" : "5000 ريال",
      description: isEnglish ? "5 days in 5-star hotels" : "5 أيام في فنادق 5 نجوم",
      image: "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
    },
    {
      title: isEnglish ? "Paris Romance" : "رومانسية باريس",
      price: isEnglish ? "3,560 SAR" : "3560 ريال",
      description: isEnglish ? "7 days in the city of love" : "7 أيام في مدينة الحب",
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114"
    },
    {
      title: isEnglish ? "Russia Beauty" : "جمال روسيا",
      price: isEnglish ? "8,900 SAR" : "8900 ريال",
      description: isEnglish ? "10 days exploring Russian landmarks" : "10 أيام في استكشاف معالم روسيا",
      image: "https://images.unsplash.com/photo-1513326738677-b964603b136d"
    },
    {
      title: isEnglish ? "London Joy" : "متعة لندن",
      price: isEnglish ? "7,800 SAR" : "7800 ريال",
      description: isEnglish ? "7 days in the city of fog" : "7 أيام في مدينة الضباب",
      image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
    }
  ]
});
