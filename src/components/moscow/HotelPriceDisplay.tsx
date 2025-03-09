
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface HotelPriceDisplayProps {
  price: string;
}

export const HotelPriceDisplay = ({ price }: HotelPriceDisplayProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <p className="text-[#ea384c] font-bold font-tajawal text-lg">
      {price} {isEnglish ? "SAR" : "ريال"}
    </p>
  );
};
