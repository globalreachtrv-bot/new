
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
        "Private airport transfers",
        "5-star mountain resorts",
        "Gourmet Swiss breakfast",
        "Alpine luxury chalets"
      ],
      hotels: [
        {
          title: "Zurich Lake View Hotel",
          stars: 5,
          description: "Luxury hotel with panoramic lake views",
          price: "$270/night",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
        },
        {
          title: "Geneva Luxury Suites",
          stars: 5,
          description: "Elegant suites with views of Mont Blanc",
          price: "$260/night",
          images: ["/lovable-uploads/dd3ad63f-0207-4ade-a04e-9a3ea414a2b2.jpeg"]
        },
        {
          title: "Alpine Grand Chalet",
          stars: 5,
          description: "Private luxury chalets in the Swiss Alps",
          price: "$290/night",
          images: ["/lovable-uploads/3c3d09f2-8cd4-4803-a792-9e261e537035.png"]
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
        "نقل خاص من المطار",
        "منتجعات جبلية 5 نجوم",
        "إفطار سويسري فاخر",
        "شاليهات ألبية فاخرة"
      ],
      hotels: [
        {
          title: "فندق زيورخ المطل على البحيرة",
          stars: 5,
          description: "فندق فاخر مع إطلالات بانورامية على البحيرة",
          price: "$270/ليلة",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
        },
        {
          title: "أجنحة جنيف الفاخرة",
          stars: 5,
          description: "أجنحة أنيقة مع إطلالات على مون بلان",
          price: "$260/ليلة",
          images: ["/lovable-uploads/dd3ad63f-0207-4ade-a04e-9a3ea414a2b2.jpeg"]
        },
        {
          title: "شاليه ألباين جراند",
          stars: 5,
          description: "شاليهات فاخرة خاصة في جبال الألب السويسرية",
          price: "$290/ليلة",
          images: ["/lovable-uploads/3c3d09f2-8cd4-4803-a792-9e261e537035.png"]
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

export default SwitzerlandTour;
