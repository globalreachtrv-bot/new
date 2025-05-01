
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";

const NetherlandsTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "8-Day Netherlands Package",
      description: "Explore the picturesque canals, tulip fields, and historic windmills of the Netherlands",
      features: [
        "Airport pickup service",
        "4 & 5-star hotels",
        "Daily breakfast included",
        "Canal cruises"
      ],
      hotels: [
        {
          title: "Package 1",
          stars: 4,
          description: "Amsterdam - Rotterdam - Utrecht\nAirport car pickup\nAmsterdam Hotel\nRotterdam Hotel\nUtrecht Hotel\nBreakfast for two",
          price: "$230/night",
          images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Netherlands & Belgium\nAmsterdam - Brussels - Rotterdam\nAirport car pickup\nAmsterdam Hotel\nBrussels Hotel\nRotterdam Hotel\nBreakfast for two",
          price: "$250/night",
          images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Amsterdam - Keukenhof - Volendam - Giethoorn\nAirport car pickup\nAmsterdam Hotel\nVolendam Hotel\nGiethoorn Hotel\nBreakfast for two",
          price: "$270/night",
          images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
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
      title: "باقة هولندا - 8 أيام",
      description: "استكشف القنوات المائية الخلابة، حقول التوليب، وطواحين الهواء التاريخية في هولندا",
      features: [
        "استلام سياره من المطار",
        "فنادق 4 و 5 نجوم",
        "افطار يومي مشمول",
        "جولات بالقوارب"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 4,
          description: "أمستردام - روتردام - أوتريخت\nسياره من المطار\nفندق أمستردام\nفندق روتردام\nفندق أوتريخت\nافطار لشخصين",
          price: "7,600 ريال",
          images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "هولندا وبلجيكا\nأمستردام - بروكسل - روتردام\nسياره من المطار\nفندق أمستردام\nفندق بروكسل\nفندق روتردام\nافطار لشخصين",
          price: "9,200 ريال",
          images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "أمستردام - كوكنهوف - فولندام - خيتهورن\nسياره من المطار\nفندق أمستردام\nفندق فولندام\nفندق خيتهورن\nافطار لشخصين",
          price: "10,400 ريال",
          images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-orange-800 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png')] bg-cover bg-center"></div>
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

export default NetherlandsTour;
