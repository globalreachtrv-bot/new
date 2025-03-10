
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "@/components/moscow/booking-form/types";
import { useEffect } from "react";

interface PackageOption {
  name: string;
  price: string;
}

interface HotelSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedHotel?: { title: string; price: string } | null;
  packages: PackageOption[];
}

export const HotelSelect = ({ form, isEnglish, selectedHotel, packages }: HotelSelectProps) => {
  const handlePackageChange = (value: string) => {
    // Find the selected package from the list
    const selectedPackage = packages.find(p => p.name === value);
    
    // Set the hotel name
    form.setValue("hotel", value);
    
    // Extract and set the price if available
    if (selectedPackage) {
      const priceText = selectedPackage.price;
      const priceMatch = priceText.match(/(\d+)/);
      const price = priceMatch ? priceMatch[0] : "";
      form.setValue("price", price);
    }
  };

  // Update form when selectedHotel changes (when clicking Book Now on a hotel card)
  useEffect(() => {
    if (selectedHotel) {
      // Set the hotel name
      form.setValue("hotel", selectedHotel.title);
      
      // Extract and set the price
      const priceText = selectedHotel.price;
      const priceMatch = priceText.match(/(\d+)/);
      const price = priceMatch ? priceMatch[0] : "";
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
              {isEnglish ? "Select Package" : "اختر الباكج"}
            </FormLabel>
            <Select onValueChange={handlePackageChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Package" : "اختر الباكج"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white">
                {packages.map((pkg) => (
                  <SelectItem key={pkg.name} value={pkg.name} className="font-tajawal">
                    {pkg.name} - {pkg.price} {isEnglish ? "SAR" : "ريال"}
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
