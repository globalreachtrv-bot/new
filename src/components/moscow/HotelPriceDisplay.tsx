
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

interface HotelPriceDisplayProps {
  price: string;
}

export const HotelPriceDisplay = ({ price }: HotelPriceDisplayProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  if (!price) return null;
  
  // Remove any existing SAR/ريال from the price string
  const cleanPrice = price.replace(/ SAR$/, '').replace(/ ريال$/, '');
  
  return (
    <p className="text-[#ea384c] font-bold font-tajawal text-lg">
      {cleanPrice} {isEnglish ? "SAR" : "ريال"}
    </p>
  );
};
