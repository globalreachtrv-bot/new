
interface HotelDestination {
  destination: string;
  image: string;
  hotelCount: string;
}

export const getBestHotels = (isEnglish: boolean): HotelDestination[] => [
  {
    destination: isEnglish ? "Dubai Hotels" : "فنادق دبي",
    image: "/lovable-uploads/7d062b60-4e22-4092-bd6e-e4475c4b367f.png",
    hotelCount: isEnglish ? "25+ Hotels" : "+25 فندق"
  },
  {
    destination: isEnglish ? "Turkey Hotels" : "فنادق تركيا",
    image: "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
    hotelCount: isEnglish ? "35+ Hotels" : "+35 فندق"
  },
  {
    destination: isEnglish ? "Bangkok Hotels" : "فنادق بانكوك",
    image: "/lovable-uploads/27dc16d8-d3a3-448e-a201-4d2b79c05a4a.png", 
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
