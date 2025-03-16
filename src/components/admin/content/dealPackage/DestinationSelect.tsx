
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ExternalLink } from "lucide-react";

interface DestinationSelectProps {
  value: string;
  onChange: (value: string) => void;
  isEnglish: boolean;
}

export const DestinationSelect = ({ value, onChange, isEnglish }: DestinationSelectProps) => {
  const destinationOptions = [
    { value: "/cairo-hotels", label: isEnglish ? "Cairo Hotels" : "فنادق القاهرة" },
    { value: "/paris-offer", label: isEnglish ? "Paris Offer" : "عرض باريس" },
    { value: "/moscow-offers", label: isEnglish ? "Moscow Offers" : "عروض موسكو" },
    { value: "/london-tour", label: isEnglish ? "London Tour" : "جولة لندن" },
    { value: "/mauritius-magic", label: isEnglish ? "Mauritius Magic" : "سحر موريشيوس" },
    { value: "/bali-magic", label: isEnglish ? "Bali Magic" : "سحر بالي" },
    { value: "/maldives-offer", label: isEnglish ? "Maldives Offer" : "عرض المالديف" },
    { value: "/seychelles-magic", label: isEnglish ? "Seychelles Magic" : "سحر سيشل" },
    { value: "/packages2", label: isEnglish ? "All Offers" : "كل العروض" },
  ];

  return (
    <div>
      <Label className="font-tajawal">
        {isEnglish ? "Destination Link" : "رابط الوجهة"}
      </Label>
      <div className="flex gap-2 mt-2">
        <select
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-tajawal"
        >
          <option value="">{isEnglish ? "Select destination..." : "اختر الوجهة..."}</option>
          {destinationOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {value && (
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => window.open(value, '_blank')}
            title={isEnglish ? "Open link" : "فتح الرابط"}
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
