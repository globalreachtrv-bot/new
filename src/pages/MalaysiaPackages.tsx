import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { PackageCard } from "@/components/home/PackageCard";
import { motion } from "framer-motion";
import { Hotel, Star, Plane, Coffee, Car, Calendar } from "lucide-react";

const MalaysiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);

  const packages = [
    {
      title: isEnglish ? "Kuala Lumpur City Break" : "بكج شهر عسل 1",
      description: isEnglish 
        ? "5 Days\nLuxury Hotels\nCity Tours\nAll Transfers" 
        : `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">المدة: 10 ليالٍ و11 يومًا</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> "سلانغور - بينانغ - لانكاوي - كوالالمبور"</span>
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
        ? "7 Days\nBeach Resort\nIsland Tours\nAll Inclusive" 
        : `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">المدة: 10 ليالٍ و11 يومًا</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> "سلانغور - بينانغ - كوالالمبور"</span>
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
        ? "6 Days\nCultural Tours\nTemple Visits\nFood Tours" 
        : `<span class="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" /> <span class="text-red-500 font-bold underline">المدة: 12 ليالٍ و13 يومًا</span></span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> "سلانغور - سنغافورة - بينانغ - كوالالمبور"</span>
<span class="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500" /> فنادق 5 نجوم</span>
<span class="flex items-center gap-1"><Coffee className="w-4 h-4 text-brown-500" /> الإفطار لشخصين</span>
<span class="flex items-center gap-1"><Car className="w-4 h-4 text-green-500" /> خدمة الاستقبال والتوصيل</span>
<span class="flex items-center gap-1"><Plane className="w-4 h-4 text-blue-500" /> تذاكر طيران داخلية و سنغفورا</span>
<span class="font-bold mt-2">فنادق الباقة:</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق ومنتجع صنواي</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق أسكوت رافلز بليس سنغافورة</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> شانغريلا جولدن ساندز، بينانغ</span>
<span class="flex items-center gap-1"><Hotel className="w-4 h-4 text-purple-500" /> فندق ومنتجع بولمان كوالالمبور سيتي سنتر</span>`,
      price: isEnglish ? "From $750" : "13,618 ريال",
      image: "/lovable-uploads/47327ce4-6759-423a-beea-7c7fb5347357.png"
    },
    {
      title: isEnglish ? "Borneo Adventure" : "مغامرة بورنيو",
      description: isEnglish 
        ? "8 Days\nNature Resort\nWildlife Tours\nPrivate Guide" 
        : "8 أيام\nمنتجع طبيعي\nجولات برية\nمرشد خاص",
      price: isEnglish ? "From $1,100" : "من 1,100 دولار",
      image: "/lovable-uploads/f988a8a5-9e28-4d50-92b8-c9f09da495a3.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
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

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
    </div>
  );
};

export default MalaysiaPackages;
