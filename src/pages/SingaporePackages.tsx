
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { MapPin, PlaneTakeoff, Waves, Umbrella, Car, Hotel, Coffee } from "lucide-react";
import { BookingSection } from "@/components/thailand/BookingSection";
import { Separator } from "@/components/ui/separator";
import { PackageFeatures } from "@/components/thailand/PackageFeatures";
import { HotelSection } from "@/components/thailand/HotelSection";

const SingaporePackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  const content = {
    en: {
      title: "6-Day Singapore Discovery",
      description: "Explore the modern city-state with its stunning architecture, gardens, and cultural diversity",
      subtitle: "Package: Singapore City Experience",
      features: ["Private airport transfers", "Guided city tours", "5-star luxury hotels", "Daily breakfast buffet"],
      hotels: [{
        title: "Marina Bay Sands",
        stars: 5,
        description: "Iconic hotel with rooftop infinity pool offering breathtaking views of Singapore's skyline",
        price: "365 SAR/night",
        images: ["/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png"]
      }, {
        title: "Fullerton Hotel Singapore",
        stars: 5,
        description: "Historic luxury hotel set in a heritage building with views of Marina Bay",
        price: "295 SAR/night",
        images: ["/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png"]
      }, {
        title: "Pan Pacific Singapore",
        stars: 5,
        description: "Contemporary luxury hotel connected to Marina Square mall and close to major attractions",
        price: "275 SAR/night",
        images: ["/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"]
      }]
    },
    ar: {
      title: "اكتشاف سنغافورة - 6 أيام",
      description: "استكشف المدينة العصرية بهندستها المعمارية المذهلة وحدائقها وتنوعها الثقافي",
      subtitle: "باكج: تجربة مدينة سنغافورة",
      features: ["نقل خاص من المطار", "جولات مدينة مع مرشد", "فنادق فاخرة 5 نجوم", "بوفيه إفطار يومي"],
      hotels: [{
        title: "مارينا باي ساندز",
        stars: 5,
        description: "فندق أيقوني مع مسبح لا نهائي على السطح يوفر إطلالات خلابة على أفق سنغافورة",
        price: "365 ريال/ليلة",
        images: ["/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png"]
      }, {
        title: "فندق فولرتون سنغافورة",
        stars: 5,
        description: "فندق فاخر تاريخي يقع في مبنى تراثي مع إطلالات على خليج مارينا",
        price: "295 ريال/ليلة",
        images: ["/lovable-uploads/990eb21b-9a7d-4024-9bf9-2cd329f4c6dd.png"]
      }, {
        title: "بان باسيفيك سنغافورة",
        stars: 5,
        description: "فندق فاخر عصري متصل بمجمع مارينا سكوير ومول وقريب من المعالم الرئيسية",
        price: "275 ريال/ليلة",
        images: ["/lovable-uploads/287e2a53-5e97-4fb5-abde-1309426ecd56.png"]
      }]
    }
  };
  
  const text = isEnglish ? content.en : content.ar;
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-cyan-900 to-gray-900">
      <Navbar />
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          
          <h2 className="text-2xl font-bold text-white text-center font-tajawal mb-8">
            {text.subtitle}
          </h2>
          
          <PackageFeatures features={text.features}>
            <div className="md:col-span-3">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4 font-tajawal">
                  {isEnglish ? "6 Days Itinerary" : "برنامج 6 أيام"}
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "Marina Bay Sands" : "مارينا باي ساندز"}
                    </div>
                    <div className="col-span-2 font-tajawal">
                      {isEnglish ? "2 Nights" : "2 ليالي"}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "Fullerton Hotel Singapore" : "فندق فولرتون سنغافورة"}
                    </div>
                    <div className="col-span-2 font-tajawal">
                      {isEnglish ? "2 Nights" : "2 ليالي"}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-white">
                    <div className="col-span-1 font-medium font-tajawal">
                      {isEnglish ? "Pan Pacific Singapore" : "بان باسيفيك سنغافورة"}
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
                        8,900 {isEnglish ? "SAR" : "ريال"}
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

export default SingaporePackages;
