
import { Flame } from "lucide-react";
import { useEffect, useState } from "react";

interface PromotionalBannerProps {
  text: string;
}

export const PromotionalBanner = ({ text }: PromotionalBannerProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // تأكد من أن النص متاح وليس فارغًا
    if (!text || text.trim() === "") {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
  }, [text]);

  if (!isVisible) return null;

  return (
    <div className="bg-[#ea384c] text-white py-2 overflow-hidden">
      <div className="flex items-center justify-center space-x-2">
        <Flame className="w-5 h-5 animate-pulse" />
        <div className="whitespace-nowrap animate-slide">
          <span className="text-lg font-tajawal">{text}</span>
        </div>
        <Flame className="w-5 h-5 animate-pulse" />
      </div>
    </div>
  );
};
