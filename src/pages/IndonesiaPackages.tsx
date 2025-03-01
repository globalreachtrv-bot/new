
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { MapPin, PlaneTakeoff, Waves, Umbrella, Car, Hotel, Coffee } from "lucide-react";
import { BookingSection } from "@/components/thailand/BookingSection";
import { Separator } from "@/components/ui/separator";
import { PackageFeatures } from "@/components/thailand/PackageFeatures";
import { HotelSection } from "@/components/thailand/HotelSection";

const IndonesiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  const content = {
    en: {
      title: "11-Day Indonesia Package",
      description: "Experience the breathtaking beauty, vibrant culture, and extraordinary landscapes of Indonesia",
      subtitle: "Package: Jakarta - Bali - Punchak",
      features: ["Private airport transfers", "Includes domestic flights", "5-star luxury resorts", "Daily breakfast buffet"],
      additionalFeatures: ["Car pickup and drop-off at airport", "Luxury resorts and villas", "Daily breakfast buffet", "Prime locations near attractions"],
      hotels: [{
        title: "Grand Hyatt Jakarta",
        stars: 5,
        description: "Luxurious hotel in the heart of Jakarta's business district with stunning city views",
        price: "220 SAR/night",
        images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"]
      }, {
        title: "The Apurva Kempinski Bali",
        stars: 5,
        description: "Beachfront luxury resort with spectacular architecture and private pools",
        price: "295 SAR/night",
        images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"]
      }, {
        title: "Royal Tulip Gunung Geulis",
        stars: 5,
        description: "Mountain resort surrounded by lush forests and golf courses in Punchak",
        price: "245 SAR/night",
        images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"]
      }]
    },
    ar: {
      title: "باقة إندونيسيا - 11 يوم",
      description: "استمتع بالجمال الطبيعي المذهل والثقافة النابضة بالحياة والمناظر الطبيعية الاستثنائية في إندونيسيا",
      subtitle: "باكج: جاكرتا - بالي - بونشاك",
      features: ["نقل خاص من المطار", "شامل الطيران الداخلي", "منتجعات فاخرة 5 نجوم", "بوفيه إفطار يومي"],
      additionalFeatures: ["سياره من المطار استلام وتسليم", "منتجعات وفيلات فاخرة", "بوفيه إفطار يومي", "مواقع مميزة قرب المعالم السياحية"],
      hotels: [{
        title: "جراند حياة جاكرتا",
        stars: 5,
        description: "فندق فاخر في قلب منطقة الأعمال في جاكرتا مع إطلالات رائعة على المدينة",
        price: "220 ريال/ليلة",
        images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"]
      }, {
        title: "أبورفا كمبينسكي بالي",
        stars: 5,
        description: "منتجع فاخر على شاطئ البحر مع هندسة معمارية مذهلة وحمامات سباحة خاصة",
        price: "295 ريال/ليلة",
        images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"]
      }, {
        title: "رويال توليب جونونج جوليس",
        stars: 5,
        description: "منتجع جبلي محاط بالغابات الخضراء وملاعب الجولف في بونشاك",
        price: "245 ريال/ليلة",
        images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"]
      }]
    }
  };
  
  const text = isEnglish ? content.en : content.ar;
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-green-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          
          <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
            {text.subtitle}
          </h2>
          
          <PackageFeatures features={text.features}>
            <div className="md:col-span-3">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4 font-tajawal">
                  {isEnglish ? "11 Days Itinerary" : "برنامج 11 يوم"}
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "Grand Hyatt Jakarta" : "جراند حياة جاكرتا"}
                    </div>
                    <div className="col-span-2 font-tajawal">
                      {isEnglish ? "3 Nights" : "3 ليالي"}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "The Apurva Kempinski Bali" : "أبورفا كمبينسكي بالي"}
                    </div>
                    <div className="col-span-2 font-tajawal">
                      {isEnglish ? "5 Nights" : "5 ليالي"}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "Royal Tulip Gunung Geulis" : "رويال توليب جونونج جوليس"}
                    </div>
                    <div className="col-span-2 font-tajawal">
                      {isEnglish ? "3 Nights" : "3 ليالي"}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/20">
                    <div className="grid grid-cols-3 gap-4 text-white">
                      <div className="col-span-1 font-medium font-tajawal">
                        {isEnglish ? "Package Price" : "سعر الباكج"}
                      </div>
                      <div className="col-span-2 font-bold text-xl font-tajawal">
                        12,000 {isEnglish ? "SAR" : "ريال"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </PackageFeatures>

          <HotelSection title={isEnglish ? "5-Star Luxury Hotels" : "فنادق فاخرة 5 نجوم"} hotels={text.hotels} isEnglish={isEnglish} />
          
          <BookingSection isEnglish={isEnglish} />
        </div>
      </div>
    </div>
  );
};

export default IndonesiaPackages;
