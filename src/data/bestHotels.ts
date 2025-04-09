
interface HotelDestination {
  destination: string;
  image: string;
  hotelCount: string;
}

export const getBestHotels = (isEnglish: boolean): HotelDestination[] => [
  {
    destination: isEnglish ? "Dubai Hotels" : "فنادق دبي",
    image: "/lovable-uploads/c3090b1b-16ae-4ca0-adce-3f40f07c43e0.png",
    hotelCount: isEnglish ? "25+ Hotels" : "+25 فندق"
  },
  {
    destination: isEnglish ? "Turkey Hotels" : "فنادق تركيا",
    image: "/lovable-uploads/aa50d44b-4c31-454d-b966-6bb2117e01ff.png",
    hotelCount: isEnglish ? "35+ Hotels" : "+35 فندق"
  },
  {
    destination: isEnglish ? "Bangkok Hotels" : "فنادق بانكوك",
    image: "/lovable-uploads/fff9cae9-5698-4d95-bbab-820ad2284c8a.png", 
    hotelCount: isEnglish ? "18+ Hotels" : "+18 فندق"
  },
  {
    destination: isEnglish ? "Phuket Hotels" : "فنادق بوكت",
    image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
    hotelCount: isEnglish ? "15+ Hotels" : "+15 فندق"
  },
  {
    destination: isEnglish ? "Makkah & Madinah Hotels" : "فنادق مكة و المدينة",
    image: "/lovable-uploads/d4b55e14-75ea-4967-aa62-40d520deb5ae.png",
    hotelCount: isEnglish ? "20+ Hotels" : "+20 فندق"
  }
];
