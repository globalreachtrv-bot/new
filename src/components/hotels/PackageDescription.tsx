
import { ReactNode } from "react";
import { CalendarDays, Hotel, Coffee, Plane, Map, MapPin, DollarSign, Check, Train } from "lucide-react";

interface DescriptionItemProps {
  icon: ReactNode;
  text: string;
}

const DescriptionItem = ({ icon, text }: DescriptionItemProps) => (
  <div className="flex items-center gap-2">
    <div className="flex-shrink-0">{icon}</div>
    <span>{text}</span>
  </div>
);

interface PackageDescriptionProps {
  descriptionLines: string[];
  type: 'bosnia' | 'istanbul' | 'azerbaijan' | 'northernTurkey' | 'georgia' | 'albania' | 'armenia' | 'serbia' | 'singapore' | 'ethiopia' | 'salalah' | 'ukraine' | 'dubai' | 'tanzania' | 'kenya' | 'default';
}

export const PackageDescription = ({ descriptionLines, type = "hotel" }: { 
  descriptionLines: string[],
  type?: "hotel" | "africa" | "kenya" | "cyprus" | "america" | string
}) => {
  const iconProps = { className: "h-5 w-5 text-primary" };

  const cleanLines = descriptionLines.map(line => 
    line.trim().replace(/^[-•]?\s*/, '')
  );

  if (type === 'default') {
    return (
      <div className="text-gray-600 font-tajawal mb-4 space-y-2">
        {cleanLines.map((line, index) => (
          <DescriptionItem 
            key={index}
            icon={<Check {...iconProps} />} 
            text={line} 
          />
        ))}
      </div>
    );
  }

  const getDaysNightsIcon = () => <CalendarDays {...iconProps} />;
  const getHotelIcon = () => <Hotel {...iconProps} />;
  const getBreakfastIcon = () => <Coffee {...iconProps} />;
  const getTaxIcon = () => <DollarSign {...iconProps} />;
  const getTransferIcon = () => <Plane {...iconProps} />;
  const getLocationIcon = () => <MapPin {...iconProps} />;
  const getToursIcon = () => <Map {...iconProps} />;
  const getTrainIcon = () => <Train {...iconProps} />;

  const findIndex = (keywords: string[], lines: string[]) => {
    return lines.findIndex(line => 
      keywords.some(keyword => line.toLowerCase().includes(keyword.toLowerCase()))
    );
  };

  const daysIndex = findIndex(['days', 'nights', 'أيام', 'ليالي', 'ايام', 'يوم'], cleanLines);
  const transferIndex = findIndex(['airport', 'pickup', 'transfer', 'drop-off', 'استقبال', 'توصيل', 'ترحيب', 'توديع', 'سيارة', 'المطار'], cleanLines);
  const hotelIndex = findIndex(['hotel', 'فندق', 'star', 'نجوم', 'regency', 'novotel', 'mercure', 'ميركيور', 'نوفوتيل', 'غراند', 'grand', 'park', 'هيلتون', 'hilton', 'منتجع', 'كوخ', 'دوستي', 'مخيم'], cleanLines);
  const breakfastIndex = findIndex(['breakfast', 'إفطار', 'فطور', 'مشمول', 'وجبة', 'افطار', 'لشخصين'], cleanLines);
  const taxIndex = findIndex(['tax', 'taxes', 'ضريبة', 'شامل الضريبة'], cleanLines);
  const toursIndex = findIndex(['tour', 'tours', 'sightseeing', 'جولات', 'سياحية', 'سفاري'], cleanLines);
  const flightIndex = findIndex(['flight', 'طيران', 'داخلي'], cleanLines);
  const trainIndex = findIndex(['train', 'قطار'], cleanLines);
  const locationIndex = findIndex([
    'tbilisi', 'batumi', 'baku', 'gabala', 'trabzon', 'rize', 'istanbul', 'bursa', 'yerevan', 'sevan', 'tirana', 'belgrade', 
    'novi', 'singapore', 'addis', 'ababa', 'ethiopia', 'salalah', 'صلالة', 'عمان', 'سنغافورة', 'باكو', 'قبالا', 'طرابزون', 
    'تبليسي', 'باتومي', 'اسطنبول', 'بورصة', 'يريفان', 'تيرانا', 'بلغراد', 'اثيوبيا', 'اديس', 'ابابا', 'كييف', 'لفيف', 
    'بوكوفيل', 'اوكرنيا', 'دبي', 'الشيخ زايد', 'dubai', 'تنزانيا', 'tanzania', 'نيروبي', 'ماساي مارا', 'ناكورو', 'كينيا', 
    'أمبوسيلي', 'kenya', 'ليماسول', 'قبرص', 'نيويورك', 'اورلاندو', 'أورلاندو', 'ميامي', 'new york', 'orlando', 'miami'
  ], cleanLines);

  return (
    <div className="text-gray-600 font-tajawal mb-4 space-y-2">
      {daysIndex >= 0 && <DescriptionItem icon={getDaysNightsIcon()} text={cleanLines[daysIndex]} />}
      {hotelIndex >= 0 && <DescriptionItem icon={getHotelIcon()} text={cleanLines[hotelIndex]} />}
      {breakfastIndex >= 0 && <DescriptionItem icon={getBreakfastIcon()} text={cleanLines[breakfastIndex]} />}
      {transferIndex >= 0 && <DescriptionItem icon={getTransferIcon()} text={cleanLines[transferIndex]} />}
      {flightIndex >= 0 && <DescriptionItem icon={getTransferIcon()} text={cleanLines[flightIndex]} />}
      {trainIndex >= 0 && <DescriptionItem icon={getTrainIcon()} text={cleanLines[trainIndex]} />}
      {toursIndex >= 0 && <DescriptionItem icon={getToursIcon()} text={cleanLines[toursIndex]} />}
      {locationIndex >= 0 && <DescriptionItem icon={getLocationIcon()} text={cleanLines[locationIndex]} />}
      {taxIndex >= 0 && <DescriptionItem icon={getTaxIcon()} text={cleanLines[taxIndex]} />}
      
      {cleanLines
        .filter((_, i) => ![daysIndex, transferIndex, hotelIndex, breakfastIndex, taxIndex, toursIndex, locationIndex, flightIndex, trainIndex]
          .includes(i) && i >= 0)
        .map((line, index) => (
          <DescriptionItem 
            key={`other-${index}`}
            icon={<Check {...iconProps} />} 
            text={line}
          />
        ))
      }
    </div>
  );
};
