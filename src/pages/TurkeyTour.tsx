
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const TurkeyTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Turkey Package",
      description: "Experience the rich cultural heritage where East meets West, explore ancient ruins and enjoy breathtaking natural landscapes",
      features: [
        "Airport pickup service",
        "4 & 5-star hotels",
        "Daily Turkish breakfast",
        "Guided city tours"
      ],
      hotels: [
        {
          title: "Package 1",
          stars: 5,
          description: "Istanbul - Cappadocia - Antalya\nAirport car pickup\nIstanbul Hotel\nCappadocia Hotel\nAntalya Hotel\nBreakfast for two",
          price: "$240/night",
          images: ["/lovable-uploads/6db1617b-d728-44e8-8511-71aca3a47b3e.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Istanbul - Bodrum - Izmir\nAirport car pickup\nIstanbul Hotel\nBodrum Hotel\nIzmir Hotel\nBreakfast for two",
          price: "$260/night",
          images: ["/lovable-uploads/6db1617b-d728-44e8-8511-71aca3a47b3e.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Turkey & Greece\nIstanbul - Cappadocia - Santorini\nAirport car pickup\nIstanbul Hotel\nCappadocia Hotel\nSantorini Hotel\nBreakfast for two",
          price: "$290/night",
          images: ["/lovable-uploads/6db1617b-d728-44e8-8511-71aca3a47b3e.png"]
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
      title: "باقة تركيا - 10 أيام",
      description: "استمتع بالتراث الثقافي الغني حيث يلتقي الشرق بالغرب، واستكشف الآثار القديمة واستمتع بالمناظر الطبيعية الخلابة",
      features: [
        "استلام سياره من المطار",
        "فنادق 4 و 5 نجوم",
        "افطار تركي يومي مشمول",
        "برنامج واحدثيات سياحية"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 5,
          description: "اسطنبول - كابادوكيا - أنطاليا\nسياره من المطار\nفندق اسطنبول\nفندق كابادوكيا\nفندق أنطاليا\nافطار لشخصين",
          price: "4,845 ريال",
          images: ["/lovable-uploads/6db1617b-d728-44e8-8511-71aca3a47b3e.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "اسطنبول - بودروم - إزمير\nسياره من المطار\nفندق اسطنبول\nفندق بودروم\nفندق إزمير\nافطار لشخصين",
          price: "5,200 ريال",
          images: ["/lovable-uploads/6db1617b-d728-44e8-8511-71aca3a47b3e.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "تركيا واليونان\nاسطنبول - كابادوكيا - سانتوريني\nسياره من المطار\nفندق اسطنبول\nفندق كابادوكيا\nفندق سانتوريني\nافطار لشخصين",
          price: "6,750 ريال",
          images: ["/lovable-uploads/6db1617b-d728-44e8-8511-71aca3a47b3e.png"]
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
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/6db1617b-d728-44e8-8511-71aca3a47b3e.png')] bg-cover bg-center"></div>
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

export default TurkeyTour;
