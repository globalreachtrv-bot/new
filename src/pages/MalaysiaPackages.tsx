
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";
import { Hotel, Star, Plane, Coffee, Car, Calendar } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { BookingSection } from "@/components/malaysia/BookingSection";

const MalaysiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);

  const packages = [
    {
      title: isEnglish ? "Kuala Lumpur City Break" : "بكج شهر عسل 1",
      description: isEnglish 
        ? `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">Duration: 10 Nights & 11 Days</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> <span class="text-blue-500 font-bold">"Selangor - Penang - Langkawi - Kuala Lumpur"</span></span>
<span class="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500" /> 5-Star Hotels</span>
<span class="flex items-center gap-1"><Coffee className="w-4 h-4 text-brown-500" /> Breakfast for Two</span>
<span class="flex items-center gap-1"><Car className="w-4 h-4 text-green-500" /> Airport Transfers</span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> Domestic Flight Tickets</span>
<span class="font-bold mt-2">Package Hotels:</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> Sunway Resort Hotel</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> DoubleTree Resort by Hilton Penang</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> Berjaya Langkawi Resort</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> Pullman Kuala Lumpur City Centre Hotel & Residences</span>`
      : `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">المدة: 10 ليالٍ و11 يومًا</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> <span class="text-blue-500 font-bold">"سلانغور - بينانغ - لانكاوي - كوالالمبور"</span></span>
<span class="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500" /> فنادق 5 نجوم</span>
<span class="flex items-center gap-1"><Coffee className="w-4 h-4 text-brown-500" /> الإفطار لشخصين</span>
<span class="flex items-center gap-1"><Car className="w-4 h-4 text-green-500" /> خدمة الاستقبال والتوصيل</span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> تذاكر طيران داخلية</span>
<span class="font-bold mt-2">فنادق الباقة:</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق ومنتجع صنواي</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق دبل تري ريزورت باي هيلتون بينانغ</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> منتجع برجايا لانكاوي</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق ومنتجع بولمان كوالالمبور سيتي سنتر</span>`,
    price: isEnglish ? "From $700" : "9,487 ريال",
    image: "/lovable-uploads/8f931583-df4d-445b-bac8-dedf79e663a4.png"
  },
  {
    title: isEnglish ? "Langkawi Paradise" : "باكج شهر عسل 2",
    description: isEnglish 
      ? `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">Duration: 10 Nights & 11 Days</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> <span class="text-blue-500 font-bold">"Selangor - Penang - Kuala Lumpur"</span></span>
<span class="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500" /> 5-Star Hotels</span>
<span class="flex items-center gap-1"><Coffee className="w-4 h-4 text-brown-500" /> Breakfast for Two</span>
<span class="flex items-center gap-1"><Car className="w-4 h-4 text-green-500" /> Airport Transfers</span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> Domestic Flight Tickets</span>
<span class="font-bold mt-2">Package Hotels:</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> Sunway Resort Hotel</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> PARKROYAL Penang Resort</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> W Kuala Lumpur</span>`
      : `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">المدة: 10 ليالٍ و11 يومًا</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> <span class="text-blue-500 font-bold">"سلانغور - بينانغ - كوالالمبور"</span></span>
<span class="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500" /> فنادق 5 نجوم</span>
<span class="flex items-center gap-1"><Coffee className="w-4 h-4 text-brown-500" /> الإفطار لشخصين</span>
<span class="flex items-center gap-1"><Car className="w-4 h-4 text-green-500" /> خدمة الاستقبال والتوصيل</span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> تذاكر طيران داخلية</span>
<span class="font-bold mt-2">فنادق الباقة:</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق ومنتجع صنواي</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> منتجع باركرويال بينانغ</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق W كوالالمبور</span>`,
    price: isEnglish ? "From $900" : "9,478 ريال",
    image: "/lovable-uploads/2d174590-40b9-49b9-82a7-89d198dfa5f8.png"
  },
  {
    title: isEnglish ? "Penang Heritage" : "باكج VIP",
    description: isEnglish 
      ? `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">Duration: 12 Nights & 13 Days</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> <span class="text-blue-500 font-bold">"Selangor - Singapore - Penang - Kuala Lumpur"</span></span>
<span class="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500" /> 5-Star Hotels</span>
<span class="flex items-center gap-1"><Coffee className="w-4 h-4 text-brown-500" /> Breakfast for Two</span>
<span class="flex items-center gap-1"><Car className="w-4 h-4 text-green-500" /> Airport Transfers</span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> Domestic & Singapore Flight Tickets</span>
<span class="font-bold mt-2">Package Hotels:</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> Sunway Resort Hotel</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> Ascott Raffles Place Singapore</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> Shangri-La Golden Sands, Penang</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> Pullman Kuala Lumpur City Centre Hotel & Residences</span>`
      : `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">المدة: 12 ليالٍ و13 يومًا</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> <span class="text-blue-500 font-bold">"سلانغور - سنغافورة - بينانغ - كوالالمبور"</span></span>
<span class="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500" /> فنادق 5 نجوم</span>
<span class="flex items-center gap-1"><Coffee className="w-4 h-4 text-brown-500" /> الإفطار لشخصين</span>
<span class="flex items-center gap-1"><Car className="w-4 h-4 text-green-500" /> خدمة الاستقبال والتوصيل</span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> تذاكر طيران داخلية و سنغفورا</span>
<span class="font-bold mt-2">فنادق الباقة:</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق ومنتجع صنواي</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق أسكوت رافلز بليس سنغافورة</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> شانغريلا جولدن ساندس، بينانغ</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق ومنتجع بولمان كوالالمبور سيتي سنتر</span>`,
    price: isEnglish ? "From $750" : "13,618 ريال",
    image: "/lovable-uploads/47327ce4-6759-423a-beea-7c7fb5347357.png"
  }
];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={packages[0].image}
          alt="Malaysia Packages Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Malaysia Packages" : "باقات ماليزيا"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Discover the diversity of Malaysia" 
                : "اكتشف تنوع ماليزيا"}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative pt-8 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/8f931583-df4d-445b-bac8-dedf79e663a4.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <main className="py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg, index) => (
                <PackageCard
                  key={index}
                  package={pkg}
                  buttonText={isEnglish ? "Book Now" : "احجز الآن"}
                  onClick={() => console.log(`Booking ${pkg.title}`)}
                />
              ))}
            </div>
          </main>
          
          <div className="max-w-6xl mx-auto my-16">
            <Separator className="h-1 bg-white/20" />
          </div>
          
          <BookingSection isEnglish={isEnglish} />
        </div>
      </div>
    </div>
  );
};

export default MalaysiaPackages;
