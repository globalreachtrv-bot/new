
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const SwitzerlandTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Switzerland Package",
      description: "Experience the breathtaking beauty of Swiss Alps, crystal-clear lakes, and charming villages",
      features: [
        "Airport pickup service",
        "5-star luxury hotels",
        "Daily breakfast included",
        "Mountain excursions"
      ],
      hotels: [
        {
          title: "Package 1",
          stars: 5,
          description: "Zurich - Lucerne - Interlaken\nAirport car pickup\nZurich Hotel\nLucerne Hotel\nInterlaken Hotel\nBreakfast for two",
          price: "$320/night",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Switzerland & France\nZurich - Geneva - Lucerne - Paris\nAirport car pickup\nZurich Hotel\nGeneva Hotel\nLucerne Hotel\nParis Hotel\nBreakfast for two",
          price: "$350/night",
          images: ["/lovable-uploads/2896b4ba-5737-4a5d-9776-d876f92e528a.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Swiss Lakes & Alps\nZurich - Zermatt - Lucerne - Interlaken\nAirport car pickup\nZurich Hotel\nZermatt Hotel\nLucerne Hotel\nInterlaken Hotel\nBreakfast for two",
          price: "$370/night",
          images: ["/lovable-uploads/cd47224a-4bf4-42ff-9308-b0c215a6e784.png"]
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
      title: "باقة سويسرا - 10 أيام",
      description: "استمتع بجمال جبال الألب السويسرية والبحيرات الصافية والقرى الساحرة",
      features: [
        "استلام سياره من المطار",
        "فنادق فاخرة 5 نجوم",
        "افطار يومي مشمول",
        "برنامج واحدثيات سياحية"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 5,
          description: "زيورخ - لوسيرن - انترلاكن\nسياره من المطار\nفندق زيورخ\nفندق لوسيرن\nفندق انترلاكن\nافطار لشخصين",
          price: "12,100 ريال",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "سويسرا و فرنسا\nزيورخ - جنيف - لوسيرن - باريس\nسياره من المطار\nفندق زيورخ\nفندق جنيف\nفندق لوسيرن\nفندق باريس\nافطار لشخصين",
          price: "14,800 ريال",
          images: ["/lovable-uploads/2896b4ba-5737-4a5d-9776-d876f92e528a.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "بحيرات وجبال سويسرا\nزيورخ - زيرمات - لوسيرن - انترلاكن\nسياره من المطار\nفندق زيورخ\nفندق زيرمات\nفندق لوسيرن\nفندق انترلاكن\nافطار لشخصين",
          price: "16,200 ريال",
          images: ["/lovable-uploads/cd47224a-4bf4-42ff-9308-b0c215a6e784.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-800 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png')] bg-cover bg-center"></div>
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

export default SwitzerlandTour;
