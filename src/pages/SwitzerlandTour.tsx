
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

const SwitzerlandTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Switzerland Package",
      description: "Explore the Alpine paradise with breathtaking mountain views and luxury experiences",
      features: [
        "Airport car pickup",
        "5-star mountain resorts",
        "Gourmet Swiss breakfast",
        "Tourism program and coordinates"
      ],
      hotels: [
        {
          title: "Package 1",
          stars: 5,
          description: "Geneva - Lucerne - Interlaken\n\nAirport car pickup\nGeneva Hotel\nLucerne Hotel\nInterlaken Hotel\nBreakfast for two",
          price: "$270/night",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Chamonix - Annecy - Lucerne - Interlaken - Geneva\n\nAirport car pickup\nChamonix Hotel\nAnnecy Hotel\nLucerne Hotel\nInterlaken Hotel\nGeneva Hotel\nBreakfast for two",
          price: "$260/night",
          images: ["/lovable-uploads/dd3ad63f-0207-4ade-a04e-9a3ea414a2b2.jpeg"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Lucerne - Interlaken - Zermatt - Geneva\n\nAirport car pickup\nLucerne Hotel\nInterlaken Hotel\nZermatt Hotel\nGeneva Hotel\nBreakfast for two",
          price: "$290/night",
          images: ["/lovable-uploads/3c3d09f2-8cd4-4803-a792-9e261e537035.png"]
        },
        {
          title: "Package 4",
          stars: 5,
          description: "Lugano - Interlaken - Heidiland - Como\n\nAirport car pickup\nLugano Hotel\nInterlaken Hotel\nHeidiland Hotel\nComo Hotel\nBreakfast for two",
          price: "$280/night",
          images: ["/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png"]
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
      description: "استكشف جنة الألب مع إطلالات جبلية خلابة وتجارب فاخرة",
      features: [
        "استلام سياره من المطار",
        "منتجعات جبلية 5 نجوم",
        "إفطار سويسري فاخر",
        "احدثيات و برنامج سياحي"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 5,
          description: "جنيف - لوزيرن - انترلكن\n\nسياره من المطار\nفندق جنيف\nفندق لوزيرن\nفندق انترلكن\nافطار لشخصين",
          price: "$270/ليلة",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "شامونية - انسي - لوزيرن - انترلكن - جنيف\n\nسياره من المطار\nفندق شمونية\nفندق انسي\nفندق لوزيرن\nفندق انترلكن\nفندق جنيف\nافطار لشخصين",
          price: "$260/ليلة",
          images: ["/lovable-uploads/dd3ad63f-0207-4ade-a04e-9a3ea414a2b2.jpeg"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "لوزيرن - انترلكن - زيرمات - جنيف\n\nسياره من المطار\nفندق لوزيرن\nفندق انترلكن\nفندق زيرمات\nفندق جنيف\nافطار لشخصين",
          price: "$290/ليلة",
          images: ["/lovable-uploads/3c3d09f2-8cd4-4803-a792-9e261e537035.png"]
        },
        {
          title: "باكج 4",
          stars: 5,
          description: "لوقانو- انتر لكن- هايدي لاند- كومو\n\nسياره من المطار\nفندق لوقانو\nفندق انتر لاكن\nفندق هيدي لاند\nفندق كومو\nافطار لشخصين",
          price: "$280/ليلة",
          images: ["/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-indigo-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
              {isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {text.hotels.map((hotel, index) => (
                <div key={index} className="h-full">
                  <HotelCard
                    title={hotel.title}
                    stars={hotel.stars}
                    description={hotel.description}
                    images={hotel.images}
                    index={index}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-lg mx-auto mt-12" id="booking-form">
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

export default SwitzerlandTour;
