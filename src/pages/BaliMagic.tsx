
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { motion } from "framer-motion";

const BaliMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Four Seasons Resort Bali" : "فور سيزونز بالي",
      stars: 5,
      description: isEnglish 
        ? "Luxurious villas with private pools\nBeachfront location\nWorld-class spa services" 
        : "فلل فاخرة مع مسابح خاصة\nإطلالة مباشرة على الشاطئ\nخدمات سبا عالمية المستوى",
      price: isEnglish ? "2,500 USD/night" : "2,500 دولار/ليلة",
      images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"],
    },
    {
      title: isEnglish ? "Ritz-Carlton Bali" : "ريتز كارلتون بالي",
      stars: 5,
      description: isEnglish 
        ? "Ocean view suites\nPrivate beach access\nGourmet restaurants" 
        : "أجنحة بإطلالة على المحيط\nشاطئ خاص\nمطاعم فاخرة",
      price: isEnglish ? "2,200 USD/night" : "2,200 دولار/ليلة",
      images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"],
    },
    {
      title: isEnglish ? "Mandapa Ritz-Carlton Reserve" : "ماندابا ريتز كارلتون ريزيرف",
      stars: 5,
      description: isEnglish 
        ? "Riverside villas\nPersonal butler service\nCultural experiences" 
        : "فلل على ضفاف النهر\nخدمة كبير الخدم الشخصي\nتجارب ثقافية",
      price: isEnglish ? "2,800 USD/night" : "2,800 دولار/ليلة",
      images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"],
    },
    {
      title: isEnglish ? "Amankila" : "أمانكيلا",
      stars: 5,
      description: isEnglish 
        ? "Cliff-side suites\nInfinity pools\nTraditional spa treatments" 
        : "أجنحة على المنحدرات\nمسابح لا متناهية\nعلاجات سبا تقليدية",
      price: isEnglish ? "2,600 USD/night" : "2,600 دولار/ليلة",
      images: ["/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-purple-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4 font-tajawal">
            {isEnglish ? "Bali Magic: 10 Days of Relaxation" : "سحر بالي: 10 أيام من الاسترخاء"}
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto font-tajawal">
            {isEnglish 
              ? "Experience the ultimate luxury in Bali's finest 5-star resorts. Immerse yourself in a world of pristine beaches, traditional culture, and world-class hospitality. Each resort offers unique experiences combining modern luxury with Balinese charm."
              : "استمتع بأقصى درجات الفخامة في أرقى منتجعات بالي من فئة 5 نجوم. اغمر نفسك في عالم من الشواطئ النقية والثقافة التقليدية والضيافة العالمية. يقدم كل منتجع تجارب فريدة تجمع بين الفخامة العصرية والسحر البالي."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotels.map((hotel, index) => (
            <HotelCard
              key={index}
              {...hotel}
              index={index}
              onBookNow={() => console.log(`Booking ${hotel.title}`)}
              bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BaliMagic;
