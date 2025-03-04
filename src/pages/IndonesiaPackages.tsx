
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { MapPin, PlaneTakeoff, Waves, Umbrella, Car, Hotel, Coffee, Star } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { IndonesiaBookingSection } from "@/components/malaysia/IndonesiaBookingSection";

const IndonesiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  const content = {
    en: {
      title: "Indonesia Packages",
      description: "Experience the tropical paradise, vibrant culture, and stunning landscapes of Indonesia",
      features: ["Private airport transfers", "Includes domestic flights", "5-star luxury hotels", "Daily breakfast buffet"],
      additionalFeatures: ["Private airport transfers", "5-star luxury hotels", "Breakfast for two", "Prime resort locations"],
      hotels: [{
        title: "Padma Resort Ubud",
        stars: 5,
        description: "Luxury resort with infinity pool overlooking lush jungle",
        price: "$220/night",
        images: ["/lovable-uploads/f4031097-bde0-4173-8cfe-3264e3b87449.png"]
      }, {
        title: "Grand Hyatt Jakarta",
        stars: 5,
        description: "Prestigious hotel in the heart of Jakarta's business district",
        price: "$245/night",
        images: ["/lovable-uploads/87e0b31b-49b9-46b5-9ec2-febf3be81a98.png"]
      }, {
        title: "Ayana Resort Bali",
        stars: 5,
        description: "World-class beachfront resort with private villas and infinity pools",
        price: "$295/night",
        images: ["/lovable-uploads/5b38db8b-86a4-4ac0-8280-0883f6093d74.png"]
      }]
    },
    ar: {
      title: "باقات إندونيسيا",
      description: "استمتع بالجنة الاستوائية والثقافة النابضة بالحياة والمناظر الطبيعية الخلابة في إندونيسيا",
      features: ["خدمة نقل خاصة من المطار", "تشمل رحلات الطيران الداخلية", "فنادق فاخرة 5 نجوم", "إفطار يومي"],
      additionalFeatures: ["خدمة الاستقبال والتوصيل", "فنادق 5 نجوم", "الإفطار لشخصين", "مواقع منتجعات مميزة"],
      hotels: [{
        title: "منتجع بادما أوبود",
        stars: 5,
        description: "منتجع فاخر مع حمام سباحة لا نهائي يطل على غابة خضراء",
        price: "$220/ليلة",
        images: ["/lovable-uploads/f4031097-bde0-4173-8cfe-3264e3b87449.png"]
      }, {
        title: "جراند حياة جاكرتا",
        stars: 5,
        description: "فندق مرموق في قلب منطقة الأعمال في جاكرتا",
        price: "$245/ليلة",
        images: ["/lovable-uploads/87e0b31b-49b9-46b5-9ec2-febf3be81a98.png"]
      }, {
        title: "أيانا ريزورت بالي",
        stars: 5,
        description: "منتجع راقي على الشاطئ مع فيلات خاصة وحمامات سباحة لا نهائية",
        price: "$295/ليلة",
        images: ["/lovable-uploads/5b38db8b-86a4-4ac0-8280-0883f6093d74.png"]
      }]
    }
  };

  const text = isEnglish ? content.en : content.ar;
  const isRtl = !isEnglish;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-green-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-tajawal">{text.title}</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-tajawal">{text.description}</p>
          </div>
          
          <div className="max-w-6xl mx-auto mt-12">
            <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
              {isEnglish ? "Premium Indonesia Experience" : "تجربة إندونيسيا الفاخرة"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" dir={isRtl ? "rtl" : "ltr"}>
              {text.additionalFeatures.map((feature, index) => (
                <Card key={index} className="bg-white/10 backdrop-blur-sm p-4 flex items-center gap-2 border-white/20">
                  <div className="bg-white/10 rounded-full p-2">
                    {index === 0 && <Car className="w-5 h-5 text-white" />}
                    {index === 1 && <Star className="w-5 h-5 text-white" />}
                    {index === 2 && <Coffee className="w-5 h-5 text-white" />}
                    {index === 3 && <MapPin className="w-5 h-5 text-white" />}
                  </div>
                  <div className="text-white text-sm font-tajawal">{feature}</div>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="max-w-6xl mx-auto mt-16">
            <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
              {isEnglish ? "Featured Destinations" : "الوجهات المميزة"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm overflow-hidden rounded-lg border border-white/20">
                <div className="relative h-48">
                  <img src="/lovable-uploads/f4031097-bde0-4173-8cfe-3264e3b87449.png" alt="Bali" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-white font-semibold font-tajawal">{isEnglish ? "Bali" : "بالي"}</h3>
                  </div>
                </div>
                <div className="p-4 text-white text-sm font-tajawal">
                  {isEnglish ? "Discover the island of gods with stunning beaches and vibrant culture" : "اكتشف جزيرة الآلهة بشواطئها الخلابة وثقافتها النابضة بالحياة"}
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm overflow-hidden rounded-lg border border-white/20">
                <div className="relative h-48">
                  <img src="/lovable-uploads/87e0b31b-49b9-46b5-9ec2-febf3be81a98.png" alt="Jakarta" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-white font-semibold font-tajawal">{isEnglish ? "Jakarta" : "جاكرتا"}</h3>
                  </div>
                </div>
                <div className="p-4 text-white text-sm font-tajawal">
                  {isEnglish ? "Explore the vibrant capital city with its rich history and modern attractions" : "استكشف العاصمة النابضة بالحياة بتاريخها الغني ومعالمها الحديثة"}
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm overflow-hidden rounded-lg border border-white/20">
                <div className="relative h-48">
                  <img src="/lovable-uploads/5b38db8b-86a4-4ac0-8280-0883f6093d74.png" alt="Lombok" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-white font-semibold font-tajawal">{isEnglish ? "Lombok" : "لومبوك"}</h3>
                  </div>
                </div>
                <div className="p-4 text-white text-sm font-tajawal">
                  {isEnglish ? "Enjoy the pristine beaches and magnificent landscapes of this hidden gem" : "استمتع بالشواطئ البكر والمناظر الطبيعية الرائعة في هذه الجوهرة المخفية"}
                </div>
              </div>
            </div>
          </div>
          
          {/* Add separator here */}
          <div className="max-w-6xl mx-auto my-16">
            <Separator className="h-1 bg-white/20" />
          </div>
          
          {/* Add booking section */}
          <IndonesiaBookingSection isEnglish={isEnglish} />
        </div>
      </div>
    </div>
  );
};

export default IndonesiaPackages;
