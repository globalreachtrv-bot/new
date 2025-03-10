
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
      description: "Experience the majestic Alps, classical music and imperial palaces in Austria",
      features: [
        "Private airport transfers",
        "5-star alpine hotels",
        "Gourmet breakfast included",
        "Luxury mountain chalets"
      ],
      hotels: [
        {
          title: "Imperial Vienna Hotel",
          stars: 5,
          description: "Luxury hotel in the center of Vienna",
          price: "$230/night",
          images: ["/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png"]
        },
        {
          title: "Salzburg Music Lodge",
          stars: 5,
          description: "Elegant hotel in Mozart's birthplace",
          price: "$210/night",
          images: ["/lovable-uploads/2896b4ba-5737-4a5d-9776-d876f92e528a.png"]
        },
        {
          title: "Alpine Chalet Innsbruck",
          stars: 5,
          description: "Mountain retreat with panoramic views",
          price: "$250/night",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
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
      description: "تجربة سفر فاخرة تشمل جبال الألب العظيمة، الموسيقى الكلاسيكية والقصور الإمبراطورية",
      features: [
        "استلام سياره من المطار",
        "فنادق 5 نجوم في جبال الألب",
        "إفطار فاخر مشمول",
        "برنامج واحدثيات سياحية"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 5,
          description: "النمسا\nفينا - هلشتاد - زلمسى - سالزبورغ\nسياره من المطار\nفندق فينا\nفندق هلشتاد\nفندق زلمسى\nفندق سالزبورغ\nافطار لشخصين",
          price: "$230/ليلة",
          images: ["/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "النمسا و المانيا\nسالزبورغ- زلمسى- قارميش- ميونخ\nسياره من المطار\nفندق سالزبوغ\nفندق زلمسي\nفندق قارمش\nفندق ميونخ\nافطار لشخصين",
          price: "$210/ليلة",
          images: ["/lovable-uploads/2896b4ba-5737-4a5d-9776-d876f92e528a.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "النمسا و المانيا\nسالزبورغ- هلشتاد- زلمسى- ميونخ\nسياره من المطار\nفندق سالزبوغ\nفندق هلشتاد\nفندق زلمسي\nفندق ميونخ\nافطار لشخصين",
          price: "$250/ليلة",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
        },
        {
          title: "باكج 4",
          stars: 5,
          description: "النمسا\nفينا - سالزبورغ - كابرون- هلشتاد\nسياره من المطار\nفندق فينا\nفندق سالزبورغ\nفندق كابرون\nفندق هلشتاد\nافطار لشخصين",
          price: "$270/ليلة",
          images: ["/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png"]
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
