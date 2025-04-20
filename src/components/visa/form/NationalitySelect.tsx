
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface Nationality {
  en: string;
  ar: string;
}

interface NationalitySelectProps {
  nationality: string;
  onNationalityChange: (value: string) => void;
  nationalities: Nationality[];
  isEnglish: boolean;
  nationalityLabel: string;
  selectNationalityText: string;
}

export const NationalitySelect = ({ 
  nationality, 
  onNationalityChange, 
  nationalities, 
  isEnglish,
  nationalityLabel,
  selectNationalityText
}: NationalitySelectProps) => {
  return (
    <div className="space-y-2">
      <Label>{nationalityLabel}</Label>
      <Select 
        required
        onValueChange={onNationalityChange}
        value={nationality}
      >
        <SelectTrigger className="w-full font-tajawal bg-white">
          <SelectValue placeholder={selectNationalityText} />
        </SelectTrigger>
        <SelectContent className="bg-white">
          {nationalities.map((nationality) => (
            <SelectItem 
              key={nationality.en.toLowerCase()} 
              value={nationality.en.toLowerCase()}
              className="bg-white hover:bg-accent/20"
            >
              {isEnglish ? nationality.en : `${nationality.ar} - ${nationality.en}`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
