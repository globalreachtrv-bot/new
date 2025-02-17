
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";

const offers = [
  "الخطوط الإيطالية: 1600 ريال من الرياض إلى روما",
  "الخطوط القطرية: 2000 ريال إلى بانكوك وبالي",
  "الخطوط البولندية: إلى وارسو من الرياض بـ 1900 ريال",
  "باكيج شهر عسل ماليزيا 5 نجوم لمدة 10 أيام: 8400 ريال (سلنغور - بينانغ - كوالالمبور)",
  "تأجير سيارات فان 7 ركاب من مطار ميونخ",
  "باكجات شهر عسل إلى المالديف لمدة 6 أيام تبدأ من 13 ألف ريال",
  "فنادق القاهرة: كونراد - سوفيتيل الجزيرة - ماريوت عمر الخيام - فيرمونت النيل"
];

const offersEn = [
  "Italian Airlines: SAR 1600 from Riyadh to Rome",
  "Qatar Airways: SAR 2000 to Bangkok and Bali",
  "Polish Airlines: SAR 1900 from Riyadh to Warsaw",
  "Malaysia Honeymoon Package 5-star for 10 days: SAR 8400 (Selangor - Penang - Kuala Lumpur)",
  "7-seater van rental from Munich Airport",
  "Maldives Honeymoon Packages for 6 days starting from SAR 13,000",
  "Cairo Hotels: Conrad - Sofitel El Gezirah - Marriott Omar Khayyam - Fairmont Nile"
];

export const NewsTicker = () => {
  const { isEnglish } = useContext(LanguageContext);
  const currentOffers = isEnglish ? offersEn : offers;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="relative w-full max-w-5xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-4 overflow-hidden"
    >
      <div className="flex items-center gap-2 animate-[slide_60s_linear_infinite]">
        {currentOffers.map((offer, index) => (
          <div 
            key={index}
            className="flex-shrink-0 whitespace-nowrap px-4"
          >
            <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
              {isEnglish ? "Offers" : "عروض"}
            </span>
            <span className="text-white text-lg mr-2">{offer}</span>
            {index !== currentOffers.length - 1 && (
              <span className="text-accent mx-4">|</span>
            )}
          </div>
        ))}
        {currentOffers.map((offer, index) => (
          <div 
            key={`duplicate-${index}`}
            className="flex-shrink-0 whitespace-nowrap px-4"
          >
            <span className="text-[#ea384c] font-bold text-xl bg-gradient-to-r from-[#ea384c] to-[#F97316] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(234,56,76,0.5)] animate-pulse">
              {isEnglish ? "Offers" : "عروض"}
            </span>
            <span className="text-white text-lg mr-2">{offer}</span>
            {index !== currentOffers.length - 1 && (
              <span className="text-accent mx-4">|</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};
