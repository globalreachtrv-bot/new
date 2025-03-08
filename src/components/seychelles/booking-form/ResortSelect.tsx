
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, resorts, resortsAr } from "./types";
import { useEffect } from "react";

interface ResortSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedResort?: { title: string; price: string } | null;
}

export const ResortSelect = ({ form, isEnglish, selectedResort }: ResortSelectProps) => {
  const resortList = isEnglish ? resorts : resortsAr;

  // Handle resort selection changes
  const handleResortChange = (value: string) => {
    const selectedResort = resortList.find(r => r.name === value);
    form.setValue("resort", value);
    if (selectedResort) {
      form.setValue("price", selectedResort.price);
    }
  };

  // Update form when selectedResort changes
  useEffect(() => {
    if (selectedResort) {
      form.setValue("resort", selectedResort.title);
      form.setValue("price", selectedResort.price);
    }
  }, [selectedResort, form]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FormField
        control={form.control}
        name="resort"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">
              {isEnglish ? "Select Resort" : "اختر المنتجع"}
            </FormLabel>
            <Select onValueChange={handleResortChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Resort" : "اختر المنتجع"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white">
                {resortList.map((resort) => (
                  <SelectItem key={resort.name} value={resort.name} className="font-tajawal">
                    {resort.name}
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
