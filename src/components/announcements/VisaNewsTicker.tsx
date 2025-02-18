
import { Passport } from "lucide-react";

const visaNews = [
  "اسبانيا: مواعيد متوفرة وخدمة سريعة VIP",
  "روسيا: تأشيرات سريعة خلال 4 أيام عمل",
  "فرنسا: مواعيد متوفرة للبصمة",
  "الصين: تأشيرات تجارية وسياحية للصين للمقيمين والمواطنين"
];

export const VisaNewsTicker = () => {
  return (
    <div className="bg-[#1a237e] text-white py-2 overflow-hidden">
      <div className="flex items-center justify-center space-x-2">
        <Passport className="w-5 h-5 animate-pulse" />
        <div className="whitespace-nowrap animate-slide">
          <span className="text-lg font-tajawal mr-2">التأشيرات:</span>
          {visaNews.map((news, index) => (
            <span key={index} className="text-lg font-tajawal">
              {news}
              {index !== visaNews.length - 1 && (
                <span className="mx-4 text-white/50">|</span>
              )}
            </span>
          ))}
        </div>
        <Passport className="w-5 h-5 animate-pulse" />
      </div>
    </div>
  );
};
