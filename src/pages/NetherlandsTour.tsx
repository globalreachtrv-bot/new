
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

const NetherlandsTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);

  const content = {
    en: {
      title: "10-Day Netherlands Package",
      description: "Discover the charm of Amsterdam's canals, Dutch windmills and vibrant tulip fields",
      features: [
        "Private airport transfers",
        "5-star canal-side hotels",
        "Daily Dutch breakfast",
        "Tulip garden tours"
      ],
      hotels: [
        {
          title: "Amsterdam Canal Suites",
          stars: 5,
          description: "Luxury suites along Amsterdam's famous canals",
          price: "$220/night",
          images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
        },
        {
          title: "Rotterdam Harbor Hotel",
          stars: 5,
          description: "Elegant hotel with views of Europe's largest port",
          price: "$210/night",
          images: ["/lovable-uploads/97f8f00e-29ac-482c-8280-8f306d9d7eba.png"]
        },
        {
          title: "Windmill Valley Resort",
          stars: 5,
          description: "Luxury countryside resort near traditional windmills",
          price: "$200/night",
          images: ["/lovable-uploads/0ca16a00-0a99-4a1a-985a-f31a26c8f207.png"]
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
      title: "باقة هولندا - 10 أيام",
      description: "اكتشف سحر قنوات أمستردام، طواحين الهواء الهولندية وحقول التوليب النابضة بالحياة",
      features: [
        "نقل خاص من المطار",
        "فنادق 5 نجوم على جانب القناة",
        "إفطار هولندي يومياً",
        "جولات في حدائق التوليب"
      ],
      hotels: [
        {
          title: "أجنحة أمستردام على القناة",
          stars: 5,
          description: "أجنحة فاخرة على طول قنوات أمستردام الشهيرة",
          price: "$220/ليلة",
          images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
        },
        {
          title: "فندق ميناء روتردام",
          stars: 5,
          description: "فندق أنيق مع إطلالات على أكبر ميناء في أوروبا",
          price: "$210/ليلة",
          images: ["/lovable-uploads/97f8f00e-29ac-482c-8280-8f306d9d7eba.png"]
        },
        {
          title: "منتجع وادي طواحين الهواء",
          stars: 5,
          description: "منتجع فاخر في الريف بالقرب من طواحين الهواء التقليدية",
          price: "$200/ليلة",
          images: ["/lovable-uploads/0ca16a00-0a99-4a1a-985a-f31a26c8f207.png"]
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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-orange-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png')] bg-cover bg-center"></div>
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

export default NetherlandsTour;
