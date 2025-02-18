
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { motion } from "framer-motion";

const BaliMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Four Seasons Resort Bali at Jimbaran Bay" : "فور سيزونز ريزورت بالي في خليج جيمباران",
      stars: 5,
      description: isEnglish 
        ? "Luxury beachfront villas\nPrivate infinity pools\nAuthentic Balinese spa" 
        : "فلل فاخرة على الشاطئ\nمسابح خاصة لا متناهية\nسبا بالي أصيل",
      price: isEnglish ? "Starting from $800/night" : "يبدأ من 800 دولار/ليلة",
      images: ["/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png"],
    },
    {
      title: isEnglish ? "The Ritz-Carlton Bali, Nusa Dua" : "ريتز كارلتون بالي، نوسا دوا",
      stars: 5,
      description: isEnglish 
        ? "Oceanfront luxury suites\nPrivate beach access\nGourmet dining experiences" 
        : "أجنحة فاخرة تطل على المحيط\nشاطئ خاص\nتجارب طعام راقية",
      price: isEnglish ? "Starting from $650/night" : "يبدأ من 650 دولار/ليلة",
      images: ["/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png"],
    },
    {
      title: isEnglish ? "Mandapa, a Ritz-Carlton Reserve" : "ماندابا، ريتز كارلتون ريزيرف",
      stars: 5,
      description: isEnglish 
        ? "Tropical forest villas\nRiver view suites\nTraditional ceremonies" 
        : "فلل وسط الغابات الاستوائية\nأجنحة تطل على النهر\nطقوس تقليدية",
      price: isEnglish ? "Starting from $900/night" : "يبدأ من 900 دولار/ليلة",
      images: ["/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png"],
    },
    {
      title: isEnglish ? "Amankila Luxury Resort" : "أمانكيلا المنتجع الفاخر",
      stars: 5,
      description: isEnglish 
        ? "Cliffside ocean suites\nInfinity pools\nCultural immersion" 
        : "أجنحة على المنحدرات تطل على المحيط\nمسابح لا متناهية\nتجربة ثقافية غامرة",
      price: isEnglish ? "Starting from $750/night" : "يبدأ من 750 دولار/ليلة",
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
          <p className="text-lg text-gray-200 max-w-3xl mx-auto font-tajawal leading-relaxed">
            {isEnglish 
              ? "Luxury Accommodation: in prestigious resorts overlooking golden beaches or lush tropical forests"
              : "الإقامة الفاخرة: في منتجعات فاخرة تطل على الشواطئ الذهبية أو الغابات الاستوائية الخضراء"}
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
