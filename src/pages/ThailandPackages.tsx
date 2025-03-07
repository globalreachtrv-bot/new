
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { MapPin, PlaneTakeoff, Waves, Umbrella, Car, Hotel, Coffee } from "lucide-react";
import { HotelTimeline } from "@/components/thailand/HotelTimeline";
import { HotelTimelinePackage2 } from "@/components/thailand/HotelTimelinePackage2";
import { PackageFeatures } from "@/components/thailand/PackageFeatures";
import { HotelSection } from "@/components/thailand/HotelSection";
import { BookingSection } from "@/components/thailand/BookingSection";
import { Separator } from "@/components/ui/separator";

const ThailandPackages = () => {
  const {
    isEnglish
  } = useContext(LanguageContext);
  const content = {
    en: {
      title: "10-Day Thailand Package",
      description: "Experience the tropical paradise, vibrant culture, and stunning beaches of Thailand",
      subtitle: "Package 1: Bangkok - Phuket",
      subtitle2: "Package 2: Phuket - Krabi - Bangkok",
      features: ["Private airport transfers", "Includes domestic flights", "5-star luxury hotels", "Daily breakfast buffet"],
      additionalFeatures: ["Car pickup and drop-off at airport", "5-star luxury hotels", "Daily breakfast buffet", "Prime hotel locations"],
      fourStarHotels: [{
        title: "Villa Tantawan Resort and Spa",
        stars: 4,
        description: "Luxury 3-bedroom villas with private pool, spa tub and free WiFi",
        price: "$150/night",
        images: ["/lovable-uploads/f4031097-bde0-4173-8cfe-3264e3b87449.png"]
      }, {
        title: "Centara Grand Beach Resort and Villas Krabi",
        stars: 4,
        description: "Comfortable resort with beach access and stunning views",
        price: "$175/night",
        images: ["/lovable-uploads/a9654f20-c45a-4420-8c19-3975f3062bde.png"]
      }, {
        title: "AVANI+ Riverside Bangkok Hotel",
        stars: 4,
        description: "Charming hotel with traditional Thai design and modern amenities",
        price: "$145/night",
        images: ["/lovable-uploads/e433c5f1-0557-4a29-8c2b-35271ab1cf1d.png"]
      }],
      hotels: [{
        title: "AVANI Sukhumvit Bangkok Hotel",
        stars: 5,
        description: "Elegant hotel located in the Sukhumvit area, close to shopping spots like Ekkamai Gateway",
        price: "$220/night",
        images: ["/lovable-uploads/13933b64-7d89-4fea-a042-10f543d6a4c0.png"]
      }, {
        title: "Dewa Phuket Resort",
        stars: 5,
        description: "Exquisite beachfront resort with private villas and infinity pools",
        price: "$275/night",
        images: ["/lovable-uploads/87e0b31b-49b9-46b5-9ec2-febf3be81a98.png"]
      }, {
        title: "DOUBLETREE BY HILTON",
        stars: 5,
        description: "Exclusive hotel with panoramic city views and luxury amenities",
        price: "$295/night",
        images: ["/lovable-uploads/5b38db8b-86a4-4ac0-8280-0883f6093d74.png"]
      }]
    },
    ar: {
      title: "باقة تايلاند - 10 أيام",
      description: "استمتع بالجنة الاستوائية والثقافة النابضة بالحياة والشواطئ الخلابة في تايلاند",
      subtitle: "باكج 1: بانكوك - بوكيت",
      subtitle2: "باكج 2: بوكيت - كرابي - بانكوك",
      features: ["نقل خاص من المطار", "شامل الطيران الداخلي", "فنادق فاخرة 5 نجوم", "بوفيه إفطار يومي"],
      additionalFeatures: ["سياره من المطار استلام وتسليم", "فنادق فاخرة 5 نجوم", "بوفيه إفطار يومي", "موقع مميزه للفنادق"],
      fourStarHotels: [{
        title: "فيلا تانتاوان ريزورت آند سبا",
        stars: 4,
        description: "فيلات فاخرة من 3 غرف نوم مع مسبح خاص وحوض سبا وخدمة الواي فاي المجانية",
        price: "$150/ليلة",
        images: ["/lovable-uploads/f4031097-bde0-4173-8cfe-3264e3b87449.png"]
      }, {
        title: "سنتارا جراند بيتش ريزورت وفيلات كرابي",
        stars: 4,
        description: "منتجع مريح مع إمكانية الوصول إلى الشاطئ وإطلالات رائعة",
        price: "$175/ليلة",
        images: ["/lovable-uploads/a9654f20-c45a-4420-8c19-3975f3062bde.png"]
      }, {
        title: "أفاني+ ريفرسايد بانكوك هوتيل",
        stars: 4,
        description: "فندق ساحر بتصميم تايلاندي تقليدي ومرافق حديثة",
        price: "$145/ليلة",
        images: ["/lovable-uploads/e433c5f1-0557-4a29-8c2b-35271ab1cf1d.png"]
      }],
      hotels: [{
        title: "فندق أفاني سوكومفيت بانكوك",
        stars: 5,
        description: "يقع الفندق في منطقة سوكومفيت وبالقرب من أماكن التسوق مثل بوابة إيكاماي",
        price: "$220/ليلة",
        images: ["/lovable-uploads/13933b64-7d89-4fea-a042-10f543d6a4c0.png"]
      }, {
        title: "منتجع ديوا بوكيت",
        stars: 5,
        description: "منتجع راقٍ على الشاطئ مع فيلات خاصة وحمامات سباحة لا نهائية",
        price: "$275/ليلة",
        images: ["/lovable-uploads/87e0b31b-49b9-46b5-9ec2-febf3be81a98.png"]
      }, {
        title: "دبل تري باي هيلتون",
        stars: 5,
        description: "فندق حصري مع إطلالات بانورامية على المدينة ومرافق فاخرة",
        price: "$295/ليلة",
        images: ["/lovable-uploads/5b38db8b-86a4-4ac0-8280-0883f6093d74.png"]
      }]
    }
  };
  const text = isEnglish ? content.en : content.ar;
  return <div className="min-h-screen bg-gradient-to-b from-gray-900 via-green-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          
          <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
            {text.subtitle}
          </h2>
          
          <PackageFeatures features={text.features}>
            <div className="md:col-span-3">
              <HotelTimeline />
            </div>
          </PackageFeatures>

          <HotelSection title={isEnglish ? "5-Star Luxury Hotels" : "فنادق فاخرة 5 نجوم"} hotels={text.hotels} isEnglish={isEnglish} />
          
          {/* Add separator here */}
          <div className="max-w-6xl mx-auto my-16">
            <Separator className="h-1 bg-white/20" />
          </div>
          
          <div className="max-w-6xl mx-auto mt-12">
            <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
              {text.subtitle2}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {text.additionalFeatures.map((feature, index) => (
                <Card key={index} className="bg-white/10 backdrop-blur-sm text-white p-4 border-0">
                  <div className="flex flex-col items-center text-center">
                    <div className="p-2 rounded-full bg-white/20 mb-3">
                      {index === 0 && <Car className="h-5 w-5" />}
                      {index === 1 && <Hotel className="h-5 w-5" />}
                      {index === 2 && <Coffee className="h-5 w-5" />}
                      {index === 3 && <MapPin className="h-5 w-5" />}
                    </div>
                    <p className="text-sm font-tajawal">{feature}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Add the new HotelTimelinePackage2 component */}
          <div className="max-w-6xl mx-auto mt-12">
            <PackageFeatures features={text.features}>
              <div className="md:col-span-3">
                <HotelTimelinePackage2 />
              </div>
            </PackageFeatures>
          </div>

          <HotelSection title={isEnglish ? "4-Star Comfortable Hotels" : "فنادق مريحة 4 نجوم"} hotels={text.fourStarHotels} isEnglish={isEnglish} />

          <BookingSection isEnglish={isEnglish} />
        </div>
      </div>
    </div>;
};

export default ThailandPackages;
