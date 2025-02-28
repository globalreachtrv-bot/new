
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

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
        "نقل خاص من المطار",
        "فنادق 5 نجوم في جبال الألب",
        "إفطار فاخر مشمول",
        "أكواخ جبلية فاخرة"
      ],
      hotels: [
        {
          title: "فندق فيينا الإمبراطوري",
          stars: 5,
          description: "فندق فاخر في وسط فيينا",
          price: "$230/ليلة",
          images: ["/lovable-uploads/0e7cd1a8-a9e7-49f0-a748-55dcb53bcb16.png"]
        },
        {
          title: "نزل سالزبورغ الموسيقي",
          stars: 5,
          description: "فندق أنيق في مسقط رأس موتسارت",
          price: "$210/ليلة",
          images: ["/lovable-uploads/2896b4ba-5737-4a5d-9776-d876f92e528a.png"]
        },
        {
          title: "شاليه إنسبروك الألبي",
          stars: 5,
          description: "ملاذ جبلي مع إطلالات بانورامية",
          price: "$250/ليلة",
          images: ["/lovable-uploads/016c73b4-c99f-467e-95e7-effc8ba8e8fd.png"]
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

export default AustriaTour;
