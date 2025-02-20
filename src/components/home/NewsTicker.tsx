
import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";

const offers = [
  "متوفر مواعيد VIP لتأشيرة إسبانيا",
  "احصل على التأشيرة الإلكترونية الروسية خلال 4 أيام فقط",
  "متوفر مواعيد تأشيرة الصين",
  "التأشيرة الإلكترونية لمنغوليا متوفرة الآن",
  "احصل على التأشيرة الإلكترونية للهند خلال 4 أيام",
  "تأشيرة دبي الإلكترونية لمقيمي دول مجلس التعاون خلال 3 أيام",
  "تأشيرة الجزائر خلال 3 أيام"
];

const offersEn = [
  "Spain VIP Appointments Available",
  "Get Russia E-Visa in 4 days only",
  "China visa appointments available",
  "Mongolia E-Visa Available Now",
  "Get India E-Visa in 4 days",
  "Dubai E-visa For GCC residents in 3 days",
  "Algeria Visa in 3 days"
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
              {isEnglish ? "Visas" : "تأشيرات"}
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
              {isEnglish ? "Visas" : "تأشيرات"}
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
