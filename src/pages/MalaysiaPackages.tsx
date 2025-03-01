
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { MapPin, PlaneTakeoff, Waves, Umbrella, Car, Hotel, Coffee } from "lucide-react";
import { BookingSection } from "@/components/thailand/BookingSection";
import { Separator } from "@/components/ui/separator";
import { PackageFeatures } from "@/components/thailand/PackageFeatures";
import { HotelSection } from "@/components/thailand/HotelSection";

const MalaysiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  const content = {
    en: {
      title: "5-Day Malaysia Experience",
      description: "Discover the vibrant cities, lush rainforests, and cultural treasures of Malaysia",
      subtitle: "Package: Kuala Lumpur - Genting Highlands",
      features: ["Private airport transfers", "Guided city tours", "4-star luxury hotels", "Daily breakfast buffet"],
      hotels: [{
        title: "The Face Suites Kuala Lumpur",
        stars: 5,
        description: "Luxury all-suite hotel with infinity pool and stunning views of the Petronas Towers",
        price: "185 SAR/night",
        images: ["/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png"]
      }, {
        title: "Resorts World Genting",
        stars: 4,
        description: "Integrated resort with entertainment, dining and shopping options at 6,000 feet above sea level",
        price: "155 SAR/night",
        images: ["/lovable-uploads/c38e7230-873f-4dbf-8262-0edfecc49f10.png"]
      }, {
        title: "Traders Hotel Kuala Lumpur",
        stars: 5,
        description: "Contemporary hotel with direct views of the Petronas Twin Towers and KLCC Park",
        price: "175 SAR/night",
        images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
      }]
    },
    ar: {
      title: "تجربة ماليزيا - 5 أيام",
      description: "اكتشف المدن النابضة بالحياة والغابات المطيرة والكنوز الثقافية في ماليزيا",
      subtitle: "باكج: كوالالمبور - مرتفعات جنتنج",
      features: ["نقل خاص من المطار", "جولات مدينة مع مرشد", "فنادق فاخرة 4 نجوم", "بوفيه إفطار يومي"],
      hotels: [{
        title: "ذا فيس سويتس كوالالمبور",
        stars: 5,
        description: "فندق فاخر جميع الأجنحة مع مسبح لا نهائي وإطلالات مذهلة على أبراج بتروناس",
        price: "185 ريال/ليلة",
        images: ["/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png"]
      }, {
        title: "ريزورتس وورلد جنتنج",
        stars: 4,
        description: "منتجع متكامل مع خيارات الترفيه والمطاعم والتسوق على ارتفاع 6000 قدم فوق مستوى سطح البحر",
        price: "155 ريال/ليلة",
        images: ["/lovable-uploads/c38e7230-873f-4dbf-8262-0edfecc49f10.png"]
      }, {
        title: "فندق تريدرز كوالالمبور",
        stars: 5,
        description: "فندق عصري مع إطلالات مباشرة على أبراج بتروناس التوأم وحديقة كيه إل سي سي",
        price: "175 ريال/ليلة",
        images: ["/lovable-uploads/0f0ad459-42eb-456f-ac39-49ed4f9cfa5b.png"]
      }]
    }
  };
  
  const text = isEnglish ? content.en : content.ar;
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          
          <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
            {text.subtitle}
          </h2>
          
          <PackageFeatures features={text.features}>
            <div className="md:col-span-3">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4 font-tajawal">
                  {isEnglish ? "5 Days Itinerary" : "برنامج 5 أيام"}
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "The Face Suites Kuala Lumpur" : "ذا فيس سويتس كوالالمبور"}
                    </div>
                    <div className="col-span-2 font-tajawal">
                      {isEnglish ? "2 Nights" : "2 ليالي"}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "Resorts World Genting" : "ريزورتس وورلد جنتنج"}
                    </div>
                    <div className="col-span-2 font-tajawal">
                      {isEnglish ? "1 Night" : "1 ليلة"}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "Traders Hotel Kuala Lumpur" : "فندق تريدرز كوالالمبور"}
                    </div>
                    <div className="col-span-2 font-tajawal">
                      {isEnglish ? "2 Nights" : "2 ليالي"}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/20">
                    <div className="grid grid-cols-3 gap-4 text-white">
                      <div className="col-span-1 font-medium font-tajawal">
                        {isEnglish ? "Package Price" : "سعر الباكج"}
                      </div>
                      <div className="col-span-2 font-bold text-xl font-tajawal">
                        7,800 {isEnglish ? "SAR" : "ريال"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </PackageFeatures>

          <HotelSection title={isEnglish ? "Luxury Hotels and Resorts" : "فنادق ومنتجعات فاخرة"} hotels={text.hotels} isEnglish={isEnglish} />
          
          <BookingSection isEnglish={isEnglish} />
        </div>
      </div>
    </div>
  );
};

export default MalaysiaPackages;
