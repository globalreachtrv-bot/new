
import { ReactNode } from "react";
import { CalendarDays, Hotel, Users, Car, MapPin, Map } from "lucide-react";

interface DescriptionItemProps {
  icon: ReactNode;
  text: string;
}

const DescriptionItem = ({ icon, text }: DescriptionItemProps) => (
  <div className="flex items-center gap-2">
    {icon}
    <span>{text}</span>
  </div>
);

interface PackageDescriptionProps {
  descriptionLines: string[];
  type: 'bosnia' | 'istanbul' | 'azerbaijan' | 'northernTurkey' | 'georgia' | 'albania' | 'armenia' | 'serbia' | 'default';
}

export const PackageDescription = ({ descriptionLines, type }: PackageDescriptionProps) => {
  const iconProps = { className: "h-5 w-5 text-primary" };

  if (type === 'default') {
    return (
      <p className="text-gray-600 font-tajawal mb-4 whitespace-pre-line text-base leading-relaxed">
        {descriptionLines.join('\n')}
      </p>
    );
  }

  return (
    <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
      {type === 'bosnia' && (
        <>
          <DescriptionItem icon={<CalendarDays {...iconProps} />} text={descriptionLines[0]} />
          <DescriptionItem icon={<Hotel {...iconProps} />} text={descriptionLines[1]} />
          <DescriptionItem icon={<Users {...iconProps} />} text={descriptionLines[2]} />
          <DescriptionItem icon={<Car {...iconProps} />} text={descriptionLines[3]} />
        </>
      )}
      
      {type === 'istanbul' && (
        <>
          <DescriptionItem icon={<MapPin {...iconProps} />} text={descriptionLines[0]} />
          <DescriptionItem icon={<Hotel {...iconProps} />} text={descriptionLines[1]} />
          <DescriptionItem icon={<Users {...iconProps} />} text={descriptionLines[2]} />
          <DescriptionItem icon={<Car {...iconProps} />} text={descriptionLines[3]} />
          <DescriptionItem icon={<CalendarDays {...iconProps} />} text={descriptionLines[4]} />
        </>
      )}
      
      {type === 'azerbaijan' && (
        <>
          <DescriptionItem icon={<MapPin {...iconProps} />} text={descriptionLines[0]} />
          <DescriptionItem icon={<Hotel {...iconProps} />} text={descriptionLines[1]} />
          <DescriptionItem icon={<Users {...iconProps} />} text={descriptionLines[2]} />
          <DescriptionItem icon={<Car {...iconProps} />} text={descriptionLines[3]} />
          <DescriptionItem icon={<CalendarDays {...iconProps} />} text={descriptionLines[4]} />
        </>
      )}
      
      {type === 'northernTurkey' && (
        <>
          <DescriptionItem icon={<MapPin {...iconProps} />} text={descriptionLines[0]} />
          <DescriptionItem icon={<CalendarDays {...iconProps} />} text={descriptionLines[1]} />
          <DescriptionItem icon={<Hotel {...iconProps} />} text={descriptionLines[2]} />
          <DescriptionItem icon={<Users {...iconProps} />} text={descriptionLines[3]} />
          <DescriptionItem icon={<Car {...iconProps} />} text={descriptionLines[4]} />
        </>
      )}
      
      {type === 'georgia' && (
        <>
          <DescriptionItem icon={<MapPin {...iconProps} />} text={descriptionLines[0]} />
          <DescriptionItem icon={<CalendarDays {...iconProps} />} text={descriptionLines[1]} />
          <DescriptionItem icon={<Hotel {...iconProps} />} text={descriptionLines[2]} />
          <DescriptionItem icon={<Users {...iconProps} />} text={descriptionLines[3]} />
          <DescriptionItem icon={<Car {...iconProps} />} text={descriptionLines[4]} />
          <DescriptionItem icon={<Map {...iconProps} />} text={descriptionLines[5]} />
        </>
      )}
      
      {type === 'armenia' && (
        <>
          <DescriptionItem icon={<MapPin {...iconProps} />} text={descriptionLines[0]} />
          <DescriptionItem icon={<CalendarDays {...iconProps} />} text={descriptionLines[1]} />
          <DescriptionItem icon={<Hotel {...iconProps} />} text={descriptionLines[2]} />
          <DescriptionItem icon={<Users {...iconProps} />} text={descriptionLines[3]} />
          <DescriptionItem icon={<Car {...iconProps} />} text={descriptionLines[4]} />
          <DescriptionItem icon={<Map {...iconProps} />} text={descriptionLines[5]} />
        </>
      )}
      
      {type === 'albania' && (
        <>
          <DescriptionItem icon={<MapPin {...iconProps} />} text={descriptionLines[0]} />
          <DescriptionItem icon={<CalendarDays {...iconProps} />} text={descriptionLines[1]} />
          <DescriptionItem icon={<Hotel {...iconProps} />} text={descriptionLines[2]} />
          <DescriptionItem icon={<Users {...iconProps} />} text={descriptionLines[3]} />
          <DescriptionItem icon={<Car {...iconProps} />} text={descriptionLines[4]} />
          <DescriptionItem icon={<Map {...iconProps} />} text={descriptionLines[5]} />
        </>
      )}
      
      {type === 'serbia' && (
        <>
          <DescriptionItem icon={<MapPin {...iconProps} />} text={descriptionLines[0]} />
          <DescriptionItem icon={<CalendarDays {...iconProps} />} text={descriptionLines[1]} />
          <DescriptionItem icon={<Hotel {...iconProps} />} text={descriptionLines[2]} />
          <DescriptionItem icon={<Users {...iconProps} />} text={descriptionLines[3]} />
          <DescriptionItem icon={<Car {...iconProps} />} text={descriptionLines[4]} />
          <DescriptionItem icon={<Map {...iconProps} />} text={descriptionLines[5]} />
        </>
      )}
    </div>
  );
};
