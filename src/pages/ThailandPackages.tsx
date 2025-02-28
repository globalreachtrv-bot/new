
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";
import { Car, Hotel, Coffee, MapPin, PlaneTakeoff, Waves, Umbrella } from "lucide-react";

// Hotel timeline component to replace "Island excursions included"
const HotelTimeline = () => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md">
      <div className="bg-orange-500 text-white font-bold text-center py-2">
        HOTEL
      </div>
      <div className="p-2 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
              <Hotel className="w-5 h-5 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              1
            </div>
          </div>
          <div className="bg-gray-100 rounded p-2 flex-1">
            <div className="font-semibold">AVANI SUKHUMVIT BANGKOK</div>
            <div className="flex justify-between text-xs">
              <div>
                <div className="text-gray-500">Check In</div>
                <div>01/04/2025</div>
              </div>
              <div>
                <div className="text-gray-500">Check Out</div>
                <div>02/04/2025</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
              <Hotel className="w-5 h-5 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-5 h-5 bg-cyan-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              2
            </div>
          </div>
          <div className="bg-gray-100 rounded p-2 flex-1">
            <div className="font-semibold">DEWA PHUKET RESORT</div>
            <div className="flex justify-between text-xs">
              <div>
                <div className="text-gray-500">Check In</div>
                <div>02/04/2025</div>
              </div>
              <div>
                <div className="text-gray-500">Check Out</div>
                <div>08/04/2025</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
              <Hotel className="w-5 h-5 text-white" />
            </div>
            <div className="absolute top-0 right-0 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              3
            </div>
          </div>
          <div className="bg-gray-100 rounded p-2 flex-1">
            <div className="font-semibold">DOUBLETREE BY HILTON</div>
            <div className="flex justify-between text-xs">
              <div>
                <div className="text-gray-500">Check In</div>
                <div>08/04/2025</div>
              </div>
              <div>
                <div className="text-gray-500">Check Out</div>
                <div>11/04/2025</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ThailandPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<any[]>([]);
  
  const content = {
    en: {
      title: "10-Day Thailand Package",
      description: "Experience the tropical paradise, vibrant culture, and stunning beaches of Thailand",
      subtitle: "Package 1: Bangkok - Phuket",
      features: ["Private airport transfers", "5-star luxury hotels", "Daily breakfast buffet"],
      additionalFeatures: ["Car pickup and drop-off at airport", "5-star luxury hotels", "Daily breakfast buffet", "Prime hotel locations"],
      fourStarHotels: [{
        title: "Bangkok City View",
        stars: 4,
        description: "Contemporary hotel located near Bangkok's main attractions and shopping districts",
        price: "$150/night",
        images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"]
      }, {
        title: "Phuket Beach Resort",
        stars: 4,
        description: "Comfortable resort with beach access and stunning views",
        price: "$175/night",
        images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"]
      }, {
        title: "Chiang Mai Riverside",
        stars: 4,
        description: "Charming hotel with traditional Thai design and modern amenities",
        price: "$145/night",
        images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"]
      }],
      hotels: [{
        title: "Bangkok Luxury Palace",
        stars: 5,
        description: "Elegant luxury hotel in the heart of Bangkok with city skyline views",
        price: "$220/night",
        images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"]
      }, {
        title: "Phuket Paradise Resort",
        stars: 5,
        description: "Exquisite beachfront resort with private villas and infinity pools",
        price: "$275/night",
        images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"]
      }, {
        title: "Phi Phi Island Retreat",
        stars: 5,
        description: "Exclusive island resort with panoramic ocean views and luxury amenities",
        price: "$295/night",
        images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"]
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
      title: "باقة تايلاند - 10 أيام",
      description: "استمتع بالجنة الاستوائية والثقافة النابضة بالحياة والشواطئ الخلابة في تايلاند",
      subtitle: "باكج 1: بانكوك - بوكيت",
      features: ["نقل خاص من المطار", "فنادق فاخرة 5 نجوم", "بوفيه إفطار يومي"],
      additionalFeatures: ["سياره من المطار استلام وتسليم", "فنادق فاخرة 5 نجوم", "بوفيه إفطار يومي", "موقع مميزه للفنادق"],
      fourStarHotels: [{
        title: "بانكوك سيتي فيو",
        stars: 4,
        description: "فندق عصري يقع بالقرب من معالم بانكوك الرئيسية ومناطق التسوق",
        price: "$150/ليلة",
        images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"]
      }, {
        title: "منتجع بوكيت بيتش",
        stars: 4,
        description: "منتجع مريح مع إمكانية الوصول إلى الشاطئ وإطلالات رائعة",
        price: "$175/ليلة",
        images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"]
      }, {
        title: "تشيانغ ماي ريفرسايد",
        stars: 4,
        description: "فندق ساحر بتصميم تايلاندي تقليدي ومرافق حديثة",
        price: "$145/ليلة",
        images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"]
      }],
      hotels: [{
        title: "قصر بانكوك الفاخر",
        stars: 5,
        description: "فندق فاخر أنيق في قلب بانكوك مع إطلالات على أفق المدينة",
        price: "$220/ليلة",
        images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"]
      }, {
        title: "منتجع بوكيت بارادايس",
        stars: 5,
        description: "منتجع راقٍ على الشاطئ مع فيلات خاصة وحمامات سباحة لا نهائية",
        price: "$275/ليلة",
        images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"]
      }, {
        title: "في في آيلاند ريتريت",
        stars: 5,
        description: "منتجع حصري في الجزيرة مع إطلالات بانورامية على المحيط ومرافق فاخرة",
        price: "$295/ليلة",
        images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"]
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
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-green-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          
          <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
            {text.subtitle}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            {text.features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex flex-col items-center gap-4 text-center">
                  {index === 0 ? <Car className="w-8 h-8 text-green-400" /> : 
                   index === 1 ? <Hotel className="w-8 h-8 text-green-400" /> : 
                   <Coffee className="w-8 h-8 text-green-400" />}
                  <p className="text-white font-tajawal">{feature}</p>
                </div>
              </div>
            ))}
            <div className="md:col-span-3">
              <HotelTimeline />
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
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
          
          <div className="max-w-6xl mx-auto mt-12">
            <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
              {isEnglish ? "Package 2: Bangkok - Chiang Mai - Krabi" : "باكج 2: بانكوك - تشيانغ ماي - كرابي"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {text.additionalFeatures.map((feature, index) => (
                <div 
                  key={index} 
                  className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="flex flex-col items-center gap-4 text-center">
                    {index === 0 ? <Car className="w-8 h-8 text-green-400" /> : 
                     index === 1 ? <Hotel className="w-8 h-8 text-green-400" /> : 
                     index === 2 ? <Coffee className="w-8 h-8 text-green-400" /> : 
                     <MapPin className="w-8 h-8 text-green-400" />}
                    <p className="text-white font-tajawal">{feature}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-6xl mx-auto mt-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {text.fourStarHotels.map((hotel, index) => (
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
              <BookingForm formLabels={text.formLabels} onSubmit={handleSubmit} />
            </Card>
          </div>

          <BookingsTable bookings={bookings} formLabels={text.formLabels} />
        </div>
      </div>
    </div>
  );
};

export default ThailandPackages;
