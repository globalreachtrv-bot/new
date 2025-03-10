import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const AustriaTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Austria Package",
      description: "Experience the charm of Austria's historic cities and alpine landscapes",
      features: [
        "Private airport transfers",
        "5-star historic hotels",
        "Daily gourmet breakfast",
        "Exclusive city tours"
      ],
      hotels: [
        {
          title: "Package 1",
          stars: 5,
          description: "Salzburg - Vienna - Hallstatt\n\nAirport car pickup\nSalzburg Hotel\nVienna Hotel\nHallstatt Hotel\nBreakfast for two",
          price: "$240/night",
          images: ["/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Salzburg - Zell am See - Garmisch - Munich\n\nAirport car pickup\nSalzburg Hotel\nZell am See Hotel\nGarmisch Hotel\nMunich Hotel\nBreakfast for two",
          price: "$220/night",
          images: ["/lovable-uploads/3685acf1-8633-4c37-b9d3-00d449704cdd.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Vienna - Graz - Klagenfurt\n\nAirport car pickup\nVienna Hotel\nGraz Hotel\nKlagenfurt Hotel\nBreakfast for two",
          price: "$260/night",
          images: ["/lovable-uploads/49e31163-989d-4991-854d-149999599e09.png"]
        },
        {
          title: "Package 4",
          stars: 5,
          description: "Innsbruck - Salzburg - Hallstatt\n\nAirport car pickup\nInnsbruck Hotel\nSalzburg Hotel\nHallstatt Hotel\nBreakfast for two",
          price: "$280/night",
          images: ["/lovable-uploads/db019530-c135-4a9c-893f-9343d999582a.png"]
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
      title: "باقة النمسا - 10 أيام",
      description: "استمتع بسحر المدن التاريخية والمناظر الطبيعية الألبية في النمسا",
      features: [
        "استلام سياره من المطار",
        "فنادق 5 نجوم",
        "إفطار فاخر يومياً",
        "برنامج سياحي"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 5,
          description: "سالزبورغ - فيينا - هالشتات\n\nسياره من المطار\nفندق سالزبورغ\nفندق فيينا\nفندق هالشتات\nافطار لشخصين",
          price: "7500 ريال",
          images: ["/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "سالزبورغ- زلمسى- قارميش- ميونخ\n\nسياره من المطار\nفندق سالزبورغ\nفندق زلمسى\nفندق قارميش\nفندق ميونخ\nافطار لشخصين",
          price: "10100 ريال",
          images: ["/lovable-uploads/3685acf1-8633-4c37-b9d3-00d449704cdd.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "فيينا - غراتس - كلاغنفورت\n\nسياره من المطار\nفندق فيينا\nفندق غراتس\nفندق كلاغنفورت\nافطار لشخصين",
          price: "9400 ريال",
          images: ["/lovable-uploads/49e31163-989d-4991-854d-149999599e09.png"]
        },
        {
          title: "باكج 4",
          stars: 5,
          description: "إنسبروك - سالزبورغ - هالشتات\n\nسياره من المطار\nفندق إنسبروك\nفندق سالزبورغ\nفندق هالشتات\nافطار لشخصين",
          price: "8900 ريال",
          images: ["/lovable-uploads/db019530-c135-4a9c-893f-9343d999582a.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png')] bg-cover bg-center"></div>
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

export default AustriaTour;
