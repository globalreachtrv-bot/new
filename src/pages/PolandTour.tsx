
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelGrid } from "@/components/hotels/HotelGrid";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { Toaster } from "@/components/ui/sonner";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

const PolandTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Poland Package",
      description: "Luxury travel experience including airport transfers and 5-star accommodations",
      features: [
        "Car rental from airport",
        "5-star hotels with luxury breakfast",
        "Daily breakfast included",
        "5-star luxury chalets"
      ],
      hotels: [
        {
          title: "Mercure Warszawa Grand",
          stars: 5,
          description: "5-star luxury in the heart of Warsaw",
          price: "$200/night",
          images: ["/lovable-uploads/887094b9-7912-41df-b08d-59e7c348b1f2.png"]
        },
        {
          title: "Metropolitan Boutique Hotel Krakow",
          stars: 5,
          description: "Elegant boutique hotel in the historic district",
          price: "$180/night",
          images: ["/lovable-uploads/99d20b17-a61a-45d7-b56b-cbc73cf2302e.png"]
        },
        {
          title: "Bambi Chalets",
          stars: 5,
          description: "Authentic wooden chalets with stunning mountain views",
          price: "$220/night",
          images: ["/lovable-uploads/a82f1e91-cfe9-4f02-a93d-1cae8fa75df4.png"]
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
      title: "باقة بولندا - 10 أيام",
      description: "تجربة سفر فاخرة تشمل النقل من وإلى المطار والإقامة في فنادق 5 نجوم",
      features: [
        "سياره ايجار من المطار",
        "فنادق 5 نجوم مع الافطار فاخرة",
        "إفطار يومي مشمول",
        "اكواخ فخمه 5 نجوم"
      ],
      hotels: [
        {
          title: "باكج 1",
          stars: 5,
          description: "وارسو - كاركوف - زوكوباني - 10 ايام\n\nسياره من المطار\nفندق وارسو\nفندق كاركوف\nفندق زوكوباني\nافطار لشخصين\n7600 ريال",
          price: "$200/ليلة",
          images: ["/lovable-uploads/887094b9-7912-41df-b08d-59e7c348b1f2.png"]
        },
        {
          title: "باكج 2",
          stars: 5,
          description: "كاركوف - زوكوباني - بوبوفا دراها - 10 ايام\n\nسياره من المطار\nفندق كاركوف\nفندق زكوباني\nفندق بوبوفا دراها\nافطار لشخصين\n6800 ريال",
          price: "$180/ليلة",
          images: ["/lovable-uploads/99d20b17-a61a-45d7-b56b-cbc73cf2302e.png"]
        },
        {
          title: "باكج 3 فاخر",
          stars: 5,
          description: "وارسو- زوكوباني - ابراغ- كاركوف - وارسو 12 يوم\n\nسياره من المطار\nفندق وارسو\nفندق زوكوباني\nفندق ابراغ\nفندق كاركوف\nافطار لشخصين\n12600 ريال",
          price: "$220/ليلة",
          images: ["/lovable-uploads/a82f1e91-cfe9-4f02-a93d-1cae8fa75df4.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
      <Navbar />
      <Toaster />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/f345564f-9d8c-40e0-96c3-a5795e6e6e67.png')] bg-cover bg-center"></div>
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
            <Card className="bg-white/5 backdrop-blur-lg border border-white/10 p-6">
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

export default PolandTour;
