
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, resorts, resortsAr } from "./types";
import { DollarSign } from "lucide-react";

interface ResortSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const ResortSelect = ({ form, isEnglish }: ResortSelectProps) => {
  const resortList = isEnglish ? resorts : resortsAr;

  const handleResortChange = (value: string) => {
    const selectedResort = resortList.find(r => r.name === value);
    form.setValue("resort", value);
    if (selectedResort) {
      form.setValue("price", selectedResort.price);
    }
  };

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
            <Select onValueChange={handleResortChange} defaultValue={field.value}>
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
              {isEnglish ? "Price (SAR)" : "السعر"}
            </FormLabel>
            <FormControl>
              <div className="relative">
                <Input 
                  readOnly
                  value={field.value ? field.value : ""}
                  className="font-tajawal bg-gray-100 pr-12"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <DollarSign className="h-5 w-5 text-green-500" />
                </div>
              </div>
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
};
