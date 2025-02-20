
import { Navbar } from "@/components/Navbar";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { LondonHotelCard } from "@/components/london/LondonHotelCard";
import { LondonHotelBookingForm } from "@/components/london/LondonHotelBookingForm";

const LondonTour = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "The Royal Garden Hotel" : "فندق رويال جاردن",
      stars: 5,
      description: isEnglish 
        ? "Experience luxury in the heart of London with panoramic city views" 
        : "استمتع بالفخامة في قلب لندن مع إطلالات بانورامية على المدينة",
      image: "/lovable-uploads/0f3b5823-b516-4b60-a880-60aa2fe2a124.png"
    },
    {
      title: isEnglish ? "The Cumberland London" : "فندق كمبرلاند لندن",
      stars: 5,
      description: isEnglish 
        ? "Iconic luxury hotel with stunning views and world-class service" 
        : "فندق فاخر مميز مع إطلالات خلابة وخدمة عالمية المستوى",
      image: "/lovable-uploads/7e4f0ca8-bf79-4873-8c70-f115ce5d435e.png"
    },
    {
      title: isEnglish ? "The Beau Tree Hotel" : "فندق ذا بو تري",
      stars: 5,
      description: isEnglish 
        ? "Modern luxury in London's finest location with exceptional amenities" 
        : "فخامة عصرية في أفضل موقع بلندن مع مرافق استثنائية",
      image: "/lovable-uploads/f82e419c-6b38-4df0-b387-955a3dce147c.png"
    },
    {
      title: isEnglish ? "Mandarin Oriental Hyde Park" : "ماندارين أورينتال هايد بارك",
      stars: 5,
      description: isEnglish 
        ? "Timeless heritage meets contemporary elegance in the heart of Knightsbridge" 
        : "التراث الخالد يلتقي بالأناقة المعاصرة في قلب نايتسبريدج",
      image: "/lovable-uploads/51b661bb-6a4c-4191-904e-94b30ad44938.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-tajawal">
            {isEnglish ? "Luxury Hotels in London" : "فنادق فاخرة في لندن"}
          </h1>
          <p className="text-xl md:text-2xl font-tajawal">
            {isEnglish ? "Experience the magic of London" : "عش سحر لندن"}
          </p>
        </div>
      </header>
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotels.map((hotel, index) => (
            <LondonHotelCard
              key={index}
              title={hotel.title}
              stars={hotel.stars}
              description={hotel.description}
              image={hotel.image}
              index={index}
            />
          ))}
        </div>
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-3xl font-bold text-center mb-8 font-tajawal">
            {isEnglish ? "Book Your 7 Days Stay" : "احجز إقامتك ٧ أيام"}
          </h2>
          <LondonHotelBookingForm />
        </div>
      </main>
    </div>
  );
};

export default LondonTour;
