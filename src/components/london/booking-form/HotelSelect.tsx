
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { londonHotelsEn, londonHotelsAr, LondonHotel } from "@/data/london/londonHotelsData";
import { Check } from "lucide-react";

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
    <div className="space-y-6">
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
                <SelectContent className="bg-white max-h-80">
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

      {form.watch("hotel") && (
        <div className="p-4 bg-gray-50 rounded-lg mt-4 border">
          <h4 className="font-tajawal font-medium mb-2 text-primary">
            {isEnglish ? "Package Details:" : "تفاصيل الباقة:"}
          </h4>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600 font-tajawal">
                {isEnglish ? "7 Days" : "٧ أيام"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600 font-tajawal">
                {isEnglish ? "Luxury Room" : "غرفة فاخرة"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600 font-tajawal">
                {isEnglish ? "Free Breakfast" : "إفطار مجاني"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600 font-tajawal">
                {isEnglish ? "Tax Included" : "شامل الضريبة"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
