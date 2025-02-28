
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

const ItalyTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Italy Package",
      description: "Immerse yourself in art, culture, and cuisine in the heart of Italy",
      features: [
        "Private airport transfers",
        "5-star historic hotels",
        "Daily gourmet breakfast",
        "Exclusive city tours"
      ],
      hotels: [
        {
          title: "Roma Imperial Palace",
          stars: 5,
          description: "Luxury hotel near the Roman Forum",
          price: "$240/night",
          images: ["/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png"]
        },
        {
          title: "Florence Art Hotel",
          stars: 5,
          description: "Elegant hotel in the artistic heart of Florence",
          price: "$220/night",
          images: ["/lovable-uploads/57b6e0b9-c9ee-4ad5-ad8c-25f3f3b14369.png"]
        },
        {
          title: "Venice Canal Suites",
          stars: 5,
          description: "Luxury suites with canal views",
          price: "$260/night",
          images: ["/lovable-uploads/563c1d72-8f87-4042-a75e-222a603dbcfb.png"]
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
      title: "باقة إيطاليا - 10 أيام",
      description: "انغمس في الفن والثقافة والمأكولات في قلب إيطاليا",
      features: [
        "نقل خاص من المطار",
        "فنادق تاريخية 5 نجوم",
        "إفطار فاخر يومياً",
        "جولات حصرية في المدينة"
      ],
      hotels: [
        {
          title: "قصر روما الإمبراطوري",
          stars: 5,
          description: "فندق فاخر بالقرب من المنتدى الروماني",
          price: "$240/ليلة",
          images: ["/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png"]
        },
        {
          title: "فندق فلورنسا الفني",
          stars: 5,
          description: "فندق أنيق في قلب فلورنسا الفني",
          price: "$220/ليلة",
          images: ["/lovable-uploads/57b6e0b9-c9ee-4ad5-ad8c-25f3f3b14369.png"]
        },
        {
          title: "أجنحة قناة البندقية",
          stars: 5,
          description: "أجنحة فاخرة مع إطلالات على القناة",
          price: "$260/ليلة",
          images: ["/lovable-uploads/563c1d72-8f87-4042-a75e-222a603dbcfb.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-green-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a983bfde-fee8-417e-9133-e9397d7f2e1a.png')] bg-cover bg-center"></div>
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

export default ItalyTour;
