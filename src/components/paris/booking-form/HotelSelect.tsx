
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, hotels, hotelsAr } from "./types";
import { useEffect, useContext } from "react";
import { cairoHotelsContent } from "@/data/cairoHotelsContent";
import { getSharmResorts } from "@/data/cairo/sharmElSheikhResorts";
import { getNorthCoastHotels } from "@/data/cairo/northCoastHotels";
import { LanguageContext } from "../../../App";

interface HotelSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedHotel?: { title: string; price: string } | null;
}

export const HotelSelect = ({ form, isEnglish, selectedHotel }: HotelSelectProps) => {
  const { isEnglish: langContextIsEnglish } = useContext(LanguageContext);
  const hotelList = isEnglish ? hotels : hotelsAr;
  
  // Get all hotels from different locations
  const currentLang = langContextIsEnglish ? 'en' : 'ar';
  const cairoHotels = cairoHotelsContent[currentLang].hotels;
  const sharmResorts = getSharmResorts(langContextIsEnglish);
  const northCoastHotels = getNorthCoastHotels(langContextIsEnglish);
  
  // Combine all hotels
  const allHotels = [
    ...cairoHotels,
    ...sharmResorts,
    ...northCoastHotels
  ];

  // Extract names and prices for dropdown
  const additionalHotelOptions = allHotels.map(hotel => ({
    name: hotel.title,
    price: extractPriceFromDescription(hotel.description)
  }));
  
  // Combine original hotels with additional ones
  const combinedHotelOptions = [...hotelList, ...additionalHotelOptions];

  const handleHotelChange = (value: string) => {
    const selectedHotel = combinedHotelOptions.find(h => h.name === value);
    form.setValue("hotel", value);
    if (selectedHotel) {
      form.setValue("price", selectedHotel.price);
    }
  };

  // Helper function to extract price
  const extractPriceFromDescription = (description: string) => {
    const priceMatch = description.match(/(\d+,\d+)/);
    return priceMatch ? priceMatch[0] : "";
  };

  // Update form when selectedHotel changes
  useEffect(() => {
    if (selectedHotel) {
      // Find matching hotel from the list or add it if not found
      const hotelName = selectedHotel.title;
      const price = selectedHotel.price;
      
      form.setValue("hotel", hotelName);
      form.setValue("price", price);
    }
  }, [selectedHotel, form]);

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
            <Select onValueChange={handleHotelChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Hotel" : "اختر الفندق"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white max-h-[400px] overflow-y-auto">
                {combinedHotelOptions.map((hotel, index) => (
                  <SelectItem key={`${hotel.name}-${index}`} value={hotel.name} className="font-tajawal">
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
