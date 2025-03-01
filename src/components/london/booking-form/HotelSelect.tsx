
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, hotels, hotelsAr } from "./types";

interface HotelSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const HotelSelect = ({ form, isEnglish }: HotelSelectProps) => {
  const hotelList = isEnglish ? hotels : hotelsAr;

  const handleHotelChange = (value: string) => {
    const selectedHotel = hotelList.find(h => h.name === value);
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
                  <SelectItem key={hotel.name} value={hotel.name} className="font-tajawal">
                    {hotel.name}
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
              {isEnglish ? "Price (SAR)" : "السعر"}
            </FormLabel>
            <FormControl>
              <div className="relative">
                <Input 
                  readOnly
                  value={field.value || ""}
                  className="font-tajawal bg-gray-100 pr-8"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <img 
                    src="/lovable-uploads/e7d609a9-45d2-4f8c-9b19-fbd47f2adec3.png" 
                    alt="Currency" 
                    className="h-4 w-4" 
                  />
                </div>
              </div>
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
};
