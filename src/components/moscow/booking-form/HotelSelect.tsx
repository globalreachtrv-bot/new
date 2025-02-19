
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { FormValues, hotels, hotelsAr } from "./types";

interface HotelSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const HotelSelect = ({ form, isEnglish }: HotelSelectProps) => {
  const hotelList = isEnglish ? hotels : hotelsAr;

  return (
    <FormField
      control={form.control}
      name="hotel"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="font-tajawal">
            {isEnglish ? "Select Hotel" : "اختر الفندق"}
          </FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger className="bg-white font-tajawal">
                <SelectValue placeholder={isEnglish ? "Select Hotel" : "اختر الفندق"} />
              </SelectTrigger>
            </FormControl>
            <SelectContent className="bg-white">
              {hotelList.map((hotel) => (
                <SelectItem key={hotel} value={hotel} className="font-tajawal">
                  {hotel}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage className="font-tajawal" />
        </FormItem>
      )}
    />
  );
};
