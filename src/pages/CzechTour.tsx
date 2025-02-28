
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

const CzechTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Czech Republic Package",
      description: "Explore the magical castles, historic towns and rich culture of Czech Republic",
      features: [
        "Private airport transfers",
        "5-star historic hotels",
        "Daily Czech breakfast",
        "Castle tours included"
      ],
      hotels: [
        {
          title: "Prague Old Town Palace",
          stars: 5,
          description: "Luxury hotel in Prague's historic center",
          price: "$200/night",
          images: ["/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png"]
        },
        {
          title: "Český Krumlov Castle View",
          stars: 5,
          description: "Elegant hotel with castle views",
          price: "$190/night",
          images: ["/lovable-uploads/5a729eac-7f63-4e3d-8fa5-85adf53721f2.png"]
        },
        {
          title: "Karlovy Vary Spa Resort",
          stars: 5,
          description: "Luxury spa resort in the famous spa town",
          price: "$210/night",
          images: ["/lovable-uploads/75d3615f-19af-4a6a-8264-eb7f320a6c56.png"]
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
      title: "باقة جمهورية التشيك - 10 أيام",
      description: "استكشف القلاع السحرية والبلدات التاريخية والثقافة الغنية لجمهورية التشيك",
      features: [
        "نقل خاص من المطار",
        "فنادق تاريخية 5 نجوم",
        "إفطار تشيكي يومياً",
        "جولات في القلاع مشمولة"
      ],
      hotels: [
        {
          title: "قصر البلدة القديمة في براغ",
          stars: 5,
          description: "فندق فاخر في وسط براغ التاريخي",
          price: "$200/ليلة",
          images: ["/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png"]
        },
        {
          title: "تشيسكي كروملوف المطل على القلعة",
          stars: 5,
          description: "فندق أنيق مع إطلالات على القلعة",
          price: "$190/ليلة",
          images: ["/lovable-uploads/5a729eac-7f63-4e3d-8fa5-85adf53721f2.png"]
        },
        {
          title: "منتجع كارلوفي فاري السبا",
          stars: 5,
          description: "منتجع سبا فاخر في مدينة المنتجعات الشهيرة",
          price: "$210/ليلة",
          images: ["/lovable-uploads/75d3615f-19af-4a6a-8264-eb7f320a6c56.png"]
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
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
              {isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {text.hotels.map((hotel, index) => (
                <HotelCard
                  key={index}
                  title={hotel.title}
                  stars={hotel.stars}
                  description={hotel.description}
                  images={hotel.images}
                  index={index}
                />
              ))}
            </div>
          </div>

          <div className="max-w-lg mx-auto mt-12">
            <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6 text-center font-tajawal">
                {isEnglish ? "Book Your Trip" : "احجز رحلتك"}
              </h3>
              <BookingForm
                formLabels={text.formLabels}
                onSubmit={handleSubmit}
              />
            </Card>
          </div>

          <BookingsTable
            bookings={bookings}
            formLabels={text.formLabels}
          />
        </div>
      </div>
    </div>
  );
};

export default CzechTour;
