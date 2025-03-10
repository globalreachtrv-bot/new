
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
          title: "Package 1",
          stars: 5,
          description: "Prague - Karlovy Vary - Pilsen\n\nAirport car pickup\nPrague Hotel\nKarlovy Vary Hotel\nPilsen Hotel\nBreakfast for two",
          price: "$200/night",
          images: ["/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png"]
        },
        {
          title: "Package 2",
          stars: 5,
          description: "Czech Republic - Poland\n\nPrague - Krakow - Zakopane - Prague\n\nAirport car pickup\nPrague Hotel\nKrakow Hotel\nZakopane Hotel\nPrague Hotel\nBreakfast for two",
          price: "$190/night",
          images: ["/lovable-uploads/e7c8472a-a17e-434f-955d-bfb378c40368.png"]
        },
        {
          title: "Package 3",
          stars: 5,
          description: "Prague - Karlovy Vary - Pilsen - Český Krumlov - Prague\n\nAirport car pickup\nPrague Hotel\nKarlovy Vary Hotel\nPilsen Hotel\nČeský Krumlov Hotel\nPrague Hotel\nBreakfast for two",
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
        "استلام سياره من المطار",
        "فنادق تاريخية 5 نجوم",
        "إفطار تشيكي يومياً",
        "برنامج واحدثيات سياحية"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 5,
          description: "ابراغ - كارلوفي فاري - بلزن\n\nسياره من المطار\nفندق ابراغ\nفندق كارلوفي فاري\nفندق بلزن\nافطار لشخصين",
          price: "$200/ليلة",
          images: ["/lovable-uploads/62f9c641-8d83-4e44-8f9f-03d25c8643bd.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "التشيك - بولندا\n\nابراغ - كراكوف - زكوباني - ابرغ\n\nسياره من المطار\nفندق ابراغ\nفندق كراكوف\nفندق زكوباني\nفندق ابرغ\nافطار لشخصين",
          price: "$190/ليلة",
          images: ["/lovable-uploads/e7c8472a-a17e-434f-955d-bfb378c40368.png"]
        },
        {
          title: "باكج 3",
          stars: 5,
          description: "ابراغ - كارلوفي فاري - بلزن - كروملوف - ابراغ\n\nسياره من المطار\nفندق ابراغ\nفندق كارلوفي فاري\nفندق بلزن\nفندق شيسكي كروملوف\nفندق ابرغ\nافطار لشخصين",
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

          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
              {isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
            </h2>
            
            {/* Updated grid for consistent card sizing */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {text.hotels.map((hotel, index) => (
                <div key={index} className="h-full">
                  <div className="h-full">
                    <HotelCard
                      title={hotel.title}
                      stars={hotel.stars}
                      description={hotel.description}
                      images={hotel.images}
                      index={index}
                    />
                  </div>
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

export default CzechTour;
