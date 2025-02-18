
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelCard } from "@/components/hotels/HotelCard";
import { motion } from "framer-motion";

const MauritiusMagic = () => {
  const { isEnglish } = useContext(LanguageContext);

  const hotels = [
    {
      title: isEnglish ? "Four Seasons Resort Mauritius at Anahita" : "فور سيزونز ريزورت موريشيوس في أناهيتا",
      stars: 5,
      description: isEnglish 
        ? "Private beach\nVilla with pool\nGolf course access" 
        : "شاطئ خاص\nفيلا مع مسبح\nملعب جولف",
      price: isEnglish ? "Starting from $850/night" : "يبدأ من 850 دولار/ليلة",
      images: ["/lovable-uploads/9a3444c2-f6c4-4322-af4c-88f18f9c836d.png"],
    },
    {
      title: isEnglish ? "One&Only Le Saint Géran" : "ون آند أونلي لو سان جيران",
      stars: 5,
      description: isEnglish 
        ? "Lagoon view suites\nPrivate peninsula\nMichelin-star dining" 
        : "أجنحة تطل على البحيرة\nشبه جزيرة خاصة\nمطعم حائز على نجمة ميشلان",
      price: isEnglish ? "Starting from $920/night" : "يبدأ من 920 دولار/ليلة",
      images: ["/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png"],
    },
    {
      title: isEnglish ? "The St. Regis Mauritius Resort" : "سانت ريجيس موريشيوس ريزورت",
      stars: 5,
      description: isEnglish 
        ? "Ocean view manor\nButler service\nExotic spa treatments" 
        : "قصر يطل على المحيط\nخدمة باتلر\nعلاجات سبا فاخرة",
      price: isEnglish ? "Starting from $780/night" : "يبدأ من 780 دولار/ليلة",
      images: ["/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4 font-tajawal">
            {isEnglish ? "Mauritius Magic: 7 Days of Paradise" : "سحر موريشيوس: 7 أيام من النعيم"}
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto font-tajawal leading-relaxed">
            {isEnglish 
              ? "Get ready for a unique experience in one of the world's most beautiful islands, featuring pristine beaches, turquoise waters, and captivating nature that steals hearts."
              : "استعدّ لتجربة فريدة في واحدة من أجمل الجزر في العالم، حيث الشواطئ البكر، والمياه الفيروزية، والطبيعة الخلابة التي تأسر القلوب"}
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

export default MauritiusMagic;
