
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { motion } from "framer-motion";

const SeychellesMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Four Seasons Resort Seychelles" : "فور سيزونز ريزورت سيشل",
      stars: 5,
      description: isEnglish 
        ? "Private villa with infinity pool\nAll-inclusive meals\nAirport transfers included\nBeachfront location" 
        : "فيلا خاصة مع مسبح لا نهائي\nجميع الوجبات شاملة\nخدمة الاستقبال والتوصيل من وإلى المطار\nموقع مباشر على الشاطئ",
      price: isEnglish ? "Starting from $1,200/night" : "يبدأ من 1,200 دولار/ليلة",
      images: ["/lovable-uploads/506cc06c-e816-4c16-92c4-b5b76af8135e.png"],
    },
    {
      title: isEnglish ? "Six Senses Zil Pasyon" : "سيكس سينسز زيل باسيون",
      stars: 5,
      description: isEnglish 
        ? "Panoramic ocean views\nAll-inclusive gourmet dining\nComplimentary transfers\nLuxury spa treatments" 
        : "إطلالات بانورامية على المحيط\nمأكولات فاخرة شاملة\nخدمة نقل مجانية\nعلاجات سبا فاخرة",
      price: isEnglish ? "Starting from $1,500/night" : "يبدأ من 1,500 دولار/ليلة",
      images: ["/lovable-uploads/9f6bca0e-1f06-440f-bdb4-6c96af346d0b.png"],
    },
    {
      title: isEnglish ? "Banyan Tree Seychelles" : "بانيان تري سيشل",
      stars: 5,
      description: isEnglish 
        ? "Colonial-style villas\nAll meals included\nPrivate beach access\nFree airport transfers" 
        : "فلل على الطراز الاستعماري\nجميع الوجبات مشمولة\nشاطئ خاص\nنقل مجاني من وإلى المطار",
      price: isEnglish ? "Starting from $1,100/night" : "يبدأ من 1,100 دولار/ليلة",
      images: ["/lovable-uploads/40f4f7bb-8b61-4726-b9a2-c754d617f8ba.png"],
    },
  ];

  return (
    <div 
      className="min-h-screen bg-gradient-to-b from-cyan-900 via-cyan-800 to-cyan-900"
    >
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4 font-tajawal">
            {isEnglish ? "Seychelles Wonder: 8 Days" : "روعة السيشل: 8 أيام"}
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto font-tajawal leading-relaxed">
            {isEnglish 
              ? "Dream archipelago in the Indian Ocean, featuring pristine beaches with soft white sand and crystal-clear turquoise waters"
              : "أرخبيل الأحلام في المحيط الهندي، حيث الشواطئ البكر ذات الرمال البيضاء الناعمة، والمياه الفيروزية الصافية"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

export default SeychellesMagic;
