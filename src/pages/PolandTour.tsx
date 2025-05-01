
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const PolandTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Poland Package",
      description: "Discover the rich history, stunning architecture, and natural beauty of Poland",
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
          description: "Warsaw - Krakow - Zakopane\nAirport car pickup\nWarsaw Hotel\nKrakow Hotel\nZakopane Chalet\nBreakfast for two",
          price: "$210/night",
          images: ["/lovable-uploads/d28a8c3d-c037-41c3-b769-ea082e23a1b9.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Poland & Czech Republic\nWarsaw - Krakow - Prague\nAirport car pickup\nWarsaw Hotel\nKrakow Hotel\nPrague Hotel\nBreakfast for two",
          price: "$230/night",
          images: ["/lovable-uploads/c78e91c0-d73e-450b-8e9e-607aea1ea03a.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Poland & Germany\nWarsaw - Krakow - Berlin\nAirport car pickup\nWarsaw Hotel\nKrakow Hotel\nBerlin Hotel\nBreakfast for two",
          price: "$250/night",
          images: ["/lovable-uploads/e7c8472a-a17e-434f-955d-bfb378c40368.png"]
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
      title: "باقة بولندا - 10 أيام",
      description: "اكتشف التاريخ الغني والعمارة المذهلة والطبيعة الخلابة في بولندا",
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
          description: "وارسو - كراكوف - زاكوباني\nسياره من المطار\nفندق وارسو\nفندق كراكوف\nأكواخ زاكوباني\nافطار لشخصين",
          price: "6,800 ريال",
          images: ["/lovable-uploads/d28a8c3d-c037-41c3-b769-ea082e23a1b9.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "بولندا وجمهورية التشيك\nوارسو - كراكوف - براغ\nسياره من المطار\nفندق وارسو\nفندق كراكوف\nفندق براغ\nافطار لشخصين",
          price: "8,300 ريال",
          images: ["/lovable-uploads/c78e91c0-d73e-450b-8e9e-607aea1ea03a.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "بولندا وألمانيا\nوارسو - كراكوف - برلين\nسياره من المطار\nفندق وارسو\nفندق كراكوف\nفندق برلين\nافطار لشخصين",
          price: "9,400 ريال",
          images: ["/lovable-uploads/e7c8472a-a17e-434f-955d-bfb378c40368.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/d28a8c3d-c037-41c3-b769-ea082e23a1b9.png')] bg-cover bg-center"></div>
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

export default PolandTour;
