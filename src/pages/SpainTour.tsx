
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
      additionalFeatures: [
        "Car pickup and drop-off at airport", 
        "5-star luxury hotels", 
        "Daily gourmet breakfast", 
        "Prime hotel locations"
      ],
      tripHighlights: [
        {
          title: "Barcelona City Tour",
          description: "Explore the stunning Sagrada Familia and Park Güell",
          icon: "plane"
        },
        {
          title: "Madrid Royal Palace",
          description: "Visit the official residence of the Spanish Royal Family",
          icon: "waves"
        },
        {
          title: "Spanish Cuisine Experience",
          description: "Enjoy authentic paella and tapas cooking classes",
          icon: "users"
        }
      ],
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
      features: ["نقل خاص من المطار", "فنادق فاخرة 5 نجوم", "إفطار فاخر يومياً", "عروض فلامنكو مشمولة"],
      additionalFeatures: [
        "سياره من المطار استلام وتسليم", 
        "فنادق فاخرة 5 نجوم", 
        "إفطار فاخر يومياً", 
        "موقع مميزه للفنادق"
      ],
      tripHighlights: [
        {
          title: "جولة مدينة برشلونة",
          description: "استكشف كنيسة ساجرادا فاميليا الرائعة وحديقة جويل",
          icon: "plane"
        },
        {
          title: "القصر الملكي في مدريد",
          description: "زيارة المقر الرسمي للعائلة الملكية الإسبانية",
          icon: "waves"
        },
        {
          title: "تجربة المطبخ الإسباني",
          description: "استمتع بدروس طهي البايلا والتاباس الأصيلة",
          icon: "users"
        }
      ],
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {text.hotels.map((hotel, index) => <HotelCard key={index} title={hotel.title} stars={hotel.stars} description={hotel.description} images={hotel.images} index={index} />)}
            </div>
          </div>
          
          <div className="max-w-6xl mx-auto mt-12">
            <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
              {isEnglish ? "Package 2: Barcelona Valencia Madrid" : "باكج 2 برشلونا فالنسيا مدريد"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {text.additionalFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="flex flex-col items-center gap-4 text-center">
                    {index === 0 ? <Car className="w-8 h-8 text-amber-400" /> :
                     index === 1 ? <Hotel className="w-8 h-8 text-amber-400" /> :
                     index === 2 ? <Coffee className="w-8 h-8 text-amber-400" /> :
                     <MapPin className="w-8 h-8 text-amber-400" />}
                    <p className="text-white font-tajawal">{feature}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trip Highlights Cards */}
          <div className="max-w-6xl mx-auto mt-12">
            <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
              {isEnglish ? "Trip Highlights" : "معالم الرحلة"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {text.tripHighlights.map((highlight, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="flex flex-col items-center gap-4 text-center">
                    {highlight.icon === "plane" ? <PlaneTakeoff className="w-8 h-8 text-amber-400" /> :
                     highlight.icon === "waves" ? <Waves className="w-8 h-8 text-amber-400" /> :
                     <Users className="w-8 h-8 text-amber-400" />}
                    <h3 className="text-xl font-bold text-white font-tajawal">{highlight.title}</h3>
                    <p className="text-white/80 font-tajawal">{highlight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-lg mx-auto mt-12">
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
