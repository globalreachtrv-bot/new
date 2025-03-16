
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface HotelSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedHotel?: { title: string; price: string } | null;
}

export function HotelSelect({ form, isEnglish, selectedHotel }: HotelSelectProps) {
  const hotels = [
    { value: "Warwick Paris Hotel", label: isEnglish ? "Warwick Paris Hotel" : "فندق وارويك باريس", price: "4953" },
    { value: "Grand Hotel Champs-Élysées Paris", label: isEnglish ? "Grand Hotel Champs-Élysées Paris" : "جراند أوتيل شانز إليزيه باريس", price: "4414" },
    { value: "Maison Albar Hotels Le Champs-Élysées", label: isEnglish ? "Maison Albar Hotels Le Champs-Élysées" : "ميزون ألبار أوتيلز لو شانز إليزيه", price: "5266" },
    { value: "Sofitel Paris Baltimore Tour Eiffel", label: isEnglish ? "Sofitel Paris Baltimore Tour Eiffel" : "سوفيتيل باريس بالتيمور تور إيفل", price: "6625" },
    { value: "Hotel Royal Saint Michel", label: isEnglish ? "Hotel Royal Saint Michel" : "فندق رويال سانت ميشيل", price: "4473" },
    { value: "Hotel Dame des Arts", label: isEnglish ? "Hotel Dame des Arts" : "فندق دام ديس آرتس", price: "7229" },
    { value: "Hotel Elysee Secret", label: isEnglish ? "Hotel Elysee Secret" : "فندق إيليزي سيكريت", price: "5378" },
    { value: "NH Paris Champs-Élysées Hotel", label: isEnglish ? "NH Paris Champs-Élysées Hotel" : "فندق إن إتش باريس شانز إليزيه", price: "5119" },
  ];

  return (
    <FormField
      control={form.control}
      name="hotel"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="font-tajawal">
            {isEnglish ? "Select Hotel" : "اختر الفندق"}
          </FormLabel>
          <FormControl>
            <Select
              onValueChange={(value) => {
                field.onChange(value);
                const selectedHotel = hotels.find(hotel => hotel.value === value);
                if (selectedHotel) {
                  form.setValue("price", selectedHotel.price);
                }
              }}
              defaultValue={field.value}
              value={field.value}
            >
              <SelectTrigger className="font-tajawal">
                <SelectValue placeholder={isEnglish ? "Select a hotel" : "اختر فندق"} />
              </SelectTrigger>
              <SelectContent>
                {hotels.map((hotel) => (
                  <SelectItem key={hotel.value} value={hotel.value} className="font-tajawal">
                    {hotel.label} - {hotel.price} {isEnglish ? "SAR" : "ريال"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>
          <FormMessage className="font-tajawal" />
        </FormItem>
      )}
    />
  );
}
