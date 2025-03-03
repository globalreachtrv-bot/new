
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { londonHotelsEn, londonHotelsAr, LondonHotel } from "@/data/london/londonHotelsData";

interface HotelSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const HotelSelect = ({ form, isEnglish }: HotelSelectProps) => {
  const hotelList = isEnglish ? londonHotelsEn : londonHotelsAr;

  const handleHotelChange = (value: string) => {
    const selectedHotel = hotelList.find(h => h.title === value);
    form.setValue("hotel", value);
    if (selectedHotel) {
      form.setValue("price", selectedHotel.price);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FormField
        control={form.control}
        name="hotel"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">
              {isEnglish ? "Select Hotel" : "اختر الفندق"}
            </FormLabel>
            <Select onValueChange={handleHotelChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Hotel" : "اختر الفندق"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white">
                {hotelList.map((hotel) => (
                  <SelectItem key={hotel.title} value={hotel.title} className="font-tajawal">
                    {hotel.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="price"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">
              {isEnglish ? "Price (SAR)" : "السعر (ريال)"}
            </FormLabel>
            <FormControl>
              <Input 
                readOnly
                value={field.value ? `${field.value} ${isEnglish ? "SAR" : "ريال"}` : ""}
                className="font-tajawal bg-gray-100"
              />
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
};
