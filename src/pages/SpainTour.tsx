
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const SpainTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "9-Day Spain Package",
      description: "Experience the vibrant culture, stunning architecture, and delicious cuisine of Spain",
      features: [
        "Airport pickup service",
        "4 & 5-star hotels",
        "Daily breakfast included",
        "Guided city tours"
      ],
      hotels: [
        {
          title: "Package 1",
          stars: 4,
          description: "Barcelona - Madrid - Seville\nAirport car pickup\nBarcelona Hotel\nMadrid Hotel\nSeville Hotel\nBreakfast for two",
          price: "$250/night",
          images: ["/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Madrid - Barcelona - Valencia\nAirport car pickup\nMadrid Hotel\nBarcelona Hotel\nValencia Hotel\nBreakfast for two",
          price: "$270/night",
          images: ["/lovable-uploads/2f2ea3ef-7489-4a45-9d7d-c908dc6daa51.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Spain & Portugal\nMadrid - Lisbon - Barcelona\nAirport car pickup\nMadrid Hotel\nLisbon Hotel\nBarcelona Hotel\nBreakfast for two",
          price: "$290/night",
          images: ["/lovable-uploads/563c1d72-8f87-4042-a75e-222a603dbcfb.png"]
        }
      ],
      formLabels: {
        name: "Full Name",
        people: "Number of People",
        date: "Travel Date",
        mobile: "Mobile Number",
        email: "Email (Optional)",
        submit: "Book Now"
      }
    },
    ar: {
      title: "باقة إسبانيا - 9 أيام",
      description: "استمتع بثقافة نابضة بالحياة، عمارة مذهلة، ومطبخ لذيذ في إسبانيا",
      features: [
        "استلام سياره من المطار",
        "فنادق 4 و 5 نجوم",
        "افطار يومي مشمول",
        "برنامج واحدثيات سياحية"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 4,
          description: "برشلونة - مدريد - إشبيلية\nسياره من المطار\nفندق برشلونة\nفندق مدريد\nفندق إشبيلية\nافطار لشخصين",
          price: "9,800 ريال",
          images: ["/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "مدريد - برشلونة - فالنسيا\nسياره من المطار\nفندق مدريد\nفندق برشلونة\nفندق فالنسيا\nافطار لشخصين",
          price: "11,500 ريال",
          images: ["/lovable-uploads/2f2ea3ef-7489-4a45-9d7d-c908dc6daa51.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "إسبانيا والبرتغال\nمدريد - لشبونة - برشلونة\nسياره من المطار\nفندق مدريد\nفندق لشبونة\nفندق برشلونة\nافطار لشخصين",
          price: "13,300 ريال",
          images: ["/lovable-uploads/563c1d72-8f87-4042-a75e-222a603dbcfb.png"]
        }
      ],
      formLabels: {
        name: "الاسم الكامل",
        people: "عدد الأشخاص",
        date: "تاريخ السفر",
        mobile: "رقم الجوال",
        email: "البريد الإلكتروني (اختياري)",
        submit: "احجز الآن"
      }
    }
  };

  const handleSubmit = (formData: any) => {
    setBookings([...bookings, formData]);
  };

  const text = isEnglish ? content.en : content.ar;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-800 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <HotelSection 
            title={isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
            hotels={text.hotels}
            isEnglish={isEnglish}
          />

          <BookingSection 
            formLabels={text.formLabels}
            bookings={bookings}
            isEnglish={isEnglish}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default SpainTour;
