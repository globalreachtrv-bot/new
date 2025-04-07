
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";
import { Car, Hotel, Coffee, MapPin, PlaneTakeoff, Waves, Users, CalendarDays } from "lucide-react";

const SpainTour = () => {
  const {
    isEnglish
  } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);
  const content = {
    en: {
      title: "10-Day Spain Package",
      description: "Experience the vibrant culture, food and architecture of Spain",
      subtitle: "Package 1: Barcelona Madrid",
      features: ["Private airport transfers", "5-star luxury hotels", "Daily gourmet breakfast", "Flamenco shows included"],
      additionalFeatures: ["Car pickup and drop-off at airport", "5-star luxury hotels", "Daily gourmet breakfast", "Prime hotel locations"],
      fourStarHotels: [{
        title: "Package 1",
        stars: 4,
        description: "Madrid - Barcelona\n\nBarcelona Hotel\nMadrid Hotel\nBreakfast for two\nTrain tickets for two",
        price: "$180/night",
        images: ["/lovable-uploads/cf7cf58e-7d73-4b81-b2ea-4294bfb50a02.png"]
      }, {
        title: "Package 2",
        stars: 4,
        description: "Madrid - Valencia - Barcelona\n\nAirport car pickup\nMadrid Hotel\nValencia Hotel\nBarcelona Hotel\nBreakfast for two",
        price: "$165/night",
        images: ["/lovable-uploads/bc05f31f-5837-41b9-8de9-db2cf7d21212.png"]
      }, {
        title: "Package 3",
        stars: 4,
        description: "Andalusia\nMadrid - Seville - Marbella - Granada\nAirport car pickup\nMadrid Hotel\nSeville Hotel\nMarbella Hotel\nGranada Hotel\nBreakfast for two",
        price: "$175/night",
        images: ["/lovable-uploads/5a5c2448-0b2d-4144-b842-a8093e092a4d.png"]
      }, {
        title: "Package 4",
        stars: 4,
        description: "Malaga - Marbella - Seville\n\nAirport car pickup\nMalaga Hotel\nMarbella Hotel\nSeville Hotel\nBreakfast for two",
        price: "$170/night",
        images: ["/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png"]
      }, {
        title: "Package 5",
        stars: 4,
        description: "Madrid - Cordoba - Seville - Marbella - Granada\n\nAirport car pickup\nMadrid Hotel\nCordoba Hotel\nSeville Hotel\nMarbella Hotel\nGranada Hotel\nMadrid Hotel\nBreakfast for two",
        price: "$185/night",
        images: ["/lovable-uploads/1e78dff9-cc76-444e-8319-21a4375d8c87.png"]
      }, {
        title: "Package 6",
        stars: 4,
        description: "Barcelona - Zaragoza - Madrid\n\nAirport car pickup\nBarcelona Hotel\nZaragoza Hotel\nMadrid Hotel\nBreakfast for two",
        price: "$190/night",
        images: ["/lovable-uploads/8e6b19aa-e01a-464d-9ea3-8be27931fcdd.png"]
      }, {
        title: "Package 7",
        stars: 4,
        description: "Malaga - Marbella - Ronda\n\nAirport car pickup\nMalaga Hotel\nMarbella Hotel\nRonda Hotel\nBreakfast for two",
        price: "$195/night",
        images: ["/lovable-uploads/71599c6c-fdde-4ede-bcc3-02be1190697d.png"]
      }, {
        title: "VIP Extended Stay Marbella",
        stars: 5,
        description: "Marbella\n\nAirport car pickup\nKempinski Hotel Resort Estepona\nBreakfast for two",
        price: "$350/night",
        images: ["/lovable-uploads/21f65dae-a4ec-4697-b15b-42af7559253e.png"]
      }],
      hotels: [{
        title: "Madrid Royal Palace",
        stars: 5,
        description: "Luxury hotel in the heart of Madrid with panoramic city views - Barcelona Madrid",
        price: "$250/night",
        images: ["/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png"]
      }, {
        title: "Madrid Palace Hotel",
        stars: 5,
        description: "Elegant hotel in central Madrid",
        price: "$225/night",
        images: ["/lovable-uploads/af6d62f8-5f14-4737-a244-ff22f63db702.png"]
      }, {
        title: "Seville Andalusian Resort",
        stars: 5,
        description: "Luxury resort with authentic Spanish atmosphere",
        price: "$215/night",
        images: ["/lovable-uploads/b2fc7451-0f46-4450-a39e-9043f7477bec.png"]
      }],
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
      title: "باقة إسبانيا - 10 أيام",
      description: "استمتع بالثقافة النابضة بالحياة والطعام والعمارة في إسبانيا",
      subtitle: "باكج 1 برشلونا مدريد",
      features: ["استلام سياره من المطار", "فنادق فاخرة 5 نجوم", "إفطار فاخر يومياً", "برنامج سياحي مع احدثيات"],
      additionalFeatures: ["سياره من المطار استلام وتسليم", "فنادق فاخرة 5 نجوم", "إفطار فاخر يومياً", "موقع مميزه للفنادق"],
      fourStarHotels: [{
        title: "باكج 1",
        stars: 4,
        description: "مدريد - برشلونا\n\nفندق برشلونا\nفندق مدريد\nافطار لشخصين\nتذاكر قطار لشخصين",
        price: "$180/ليلة",
        images: ["/lovable-uploads/cf7cf58e-7d73-4b81-b2ea-4294bfb50a02.png"]
      }, {
        title: "باكج 2",
        stars: 4,
        description: "مدريد - بالنسيا- برشلونا\n\nسياره من المطار\nفندق مدريد\nفندق بالنسيا\nفندق برشلونا\nافطار لشخصين",
        price: "$165/ليلة",
        images: ["/lovable-uploads/bc05f31f-5837-41b9-8de9-db2cf7d21212.png"]
      }, {
        title: "باكج 3",
        stars: 4,
        description: "مدريد - اشبيليه - ماربيا - غرناطه\nسياره من المطار\nفندق مدريد\nفندق اشبيليه\nفندق ماربيا\nفندق غرناطه\nافطار لشخصين",
        price: "$175/ليلة",
        images: ["/lovable-uploads/5a5c2448-0b2d-4144-b842-a8093e092a4d.png"]
      }, {
        title: "باكج 4",
        stars: 4,
        description: "ملقا - ماربيا - اشبيليه\n\nسياره من المطار\nفندق ملقا\nفندق ماربيا\nفندق اشبيليه\nافطار لشخصين",
        price: "$170/ليلة",
        images: ["/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png"]
      }, {
        title: "باكج 5",
        stars: 4,
        description: "مدريد - قرطبة - اشبيلية - ماربيا - غرناطة\n\nسياره من المطار\nفندق مدريد\nفندق قرطبة\nفندق اشبيليه\nفندق ماربيا\nفندق غرناطة\nفندق مدريد\nافطار لشخصين",
        price: "$185/ليلة",
        images: ["/lovable-uploads/1e78dff9-cc76-444e-8319-21a4375d8c87.png"]
      }, {
        title: "باكج 6",
        stars: 4,
        description: "برشلونا - سرقسطة - مدريد\n\nسياره من المطار\nفندق برشلونا\nفندق سرقسطة\nفندق مدريد\nافطار لشخصين",
        price: "$190/ليلة",
        images: ["/lovable-uploads/8e6b19aa-e01a-464d-9ea3-8be27931fcdd.png"]
      }, {
        title: "باكج 7",
        stars: 4,
        description: "ملقا - ماربيا - رندة\n\nسياره من المطار\nفندق ملقا\nفندق ماربيا\nفندق رندة\nافطار لشخصين",
        price: "$195/ليلة",
        images: ["/lovable-uploads/71599c6c-fdde-4ede-bcc3-02be1190697d.png"]
      }, {
        title: "VIP اقامه مطوله ماربيا",
        stars: 5,
        description: "ماربيا\n\nسياره من المطار\nمنتجع فندق كمبنسكي استيبونا\nافطار لشخصين",
        price: "$350/ليلة",
        images: ["/lovable-uploads/21f65dae-a4ec-4697-b15b-42af7559253e.png"]
      }],
      hotels: [{
        title: "قصر مدريد الملكي",
        stars: 5,
        description: "فندق فاخر في قلب مدريد مع إطلالات بانورامية على المدينة - برشلونة مدريد",
        price: "$250/ليلة",
        images: ["/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png"]
      }, {
        title: "فندق قصر مدريد",
        stars: 5,
        description: "فندق أنيق في وسط مدريد",
        price: "$225/ليلة",
        images: ["/lovable-uploads/af6d62f8-5f14-4737-a244-ff22f63db702.png"]
      }, {
        title: "منتجع إشبيلية الأندلسي",
        stars: 5,
        description: "منتجع فاخر بأجواء إسبانية أصيلة",
        price: "$215/ليلة",
        images: ["/lovable-uploads/b2fc7451-0f46-4450-a39e-9043f7477bec.png"]
      }],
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
  return <div className="min-h-screen bg-gradient-to-b from-gray-900 via-amber-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          
          <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
            {text.subtitle}
          </h2>
          
          <FeaturesGrid features={text.features} />

          <div className="max-w-6xl mx-auto">
            
            
          </div>
          
          

          {/* 4-Star Hotels Section */}
          <div className="max-w-7xl mx-auto mt-12">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {text.fourStarHotels.map((hotel, index) => (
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
              <BookingForm formLabels={text.formLabels} onSubmit={handleSubmit} />
            </Card>
          </div>

          <BookingsTable bookings={bookings} formLabels={text.formLabels} />
        </div>
      </div>
    </div>;
};
export default SpainTour;
