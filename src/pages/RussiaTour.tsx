
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

const RussiaTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Russia Package",
      description: "Discover the rich history and architectural marvels of Russia",
      features: [
        "Private airport transfers",
        "5-star historic hotels",
        "Daily gourmet breakfast",
        "Exclusive guided tours"
      ],
      hotels: [
        {
          title: "Moscow Grand Palace",
          stars: 5,
          description: "Luxury hotel near Red Square",
          price: "$220/night",
          images: ["/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"]
        },
        {
          title: "St. Petersburg Imperial",
          stars: 5,
          description: "Elegant hotel with views of the Winter Palace",
          price: "$210/night",
          images: ["/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"]
        },
        {
          title: "Kremlin View Hotel",
          stars: 5,
          description: "Luxury accommodations with historic views",
          price: "$230/night",
          images: ["/lovable-uploads/4e7942ac-5065-4881-b956-5efbc6888516.png"]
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
      title: "باقة روسيا - 10 أيام",
      description: "اكتشف التاريخ الغني والروائع المعمارية لروسيا",
      features: [
        "نقل خاص من المطار",
        "فنادق تاريخية 5 نجوم",
        "إفطار فاخر يومياً",
        "جولات حصرية مع مرشدين"
      ],
      hotels: [
        {
          title: "القصر الكبير موسكو",
          stars: 5,
          description: "فندق فاخر بالقرب من الساحة الحمراء",
          price: "$220/ليلة",
          images: ["/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png"]
        },
        {
          title: "سانت بطرسبرغ الإمبراطوري",
          stars: 5,
          description: "فندق أنيق مع إطلالات على قصر الشتاء",
          price: "$210/ليلة",
          images: ["/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"]
        },
        {
          title: "فندق إطلالة الكرملين",
          stars: 5,
          description: "إقامة فاخرة مع مناظر تاريخية",
          price: "$230/ليلة",
          images: ["/lovable-uploads/4e7942ac-5065-4881-b956-5efbc6888516.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/a987e292-c472-4109-a5ea-4817d46d2f28.png')] bg-cover bg-center"></div>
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

export default RussiaTour;
