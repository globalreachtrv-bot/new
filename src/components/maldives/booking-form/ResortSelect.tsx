
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface ResortSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedResort?: { title: string; price: string } | null;
}

export const ResortSelect = ({ form, isEnglish, selectedResort }: ResortSelectProps) => {
  const resorts = isEnglish 
    ? [
        { name: "Hideaway Beach Resort & Spa", price: "17300" },
        { name: "Hard Rock Hotel Maldives", price: "23380" },
        { name: "Velassaru Maldives Resort", price: "19400" },
        { name: "Dusit Thani Maldives Resort", price: "16760" },
        { name: "Nooe Maldives Resort", price: "18322" },
        { name: "Joy Island Resort", price: "20000" },
        { name: "Kandima Maldives Resort", price: "20375" },
        { name: "Madifushi Resort", price: "20525" },
        { name: "Pullman Maldives Maamutaa - VIP", price: "53250" },
        { name: "The Ritz-Carlton Maldives - VIP", price: "46125" },
        { name: "Anantara Dhigu Maldives - VIP", price: "37623" }
      ]
    : [
        { name: "منتجع وسبا هيداوي بيتش", price: "17300" },
        { name: "منتجع هارد روك المالديف", price: "23380" },
        { name: "منتجع فيلاسارو المالديف", price: "19400" },
        { name: "منتجع دوسيت ثاني المالديف", price: "16760" },
        { name: "منتجع Nooe Maldives", price: "18322" },
        { name: "منتجع Joy Island", price: "20000" },
        { name: "منتجع Kandima Maldives", price: "20375" },
        { name: "منتجع Madifushi Resort", price: "20525" },
        { name: "منتجع Pullman Maldives Maamutaa - VIP", price: "53250" },
        { name: "منتجع The Ritz-Carlton Maldives - VIP", price: "46125" },
        { name: "منتجع Anantara Dhigu Maldives - VIP", price: "37623" }
      ];

  // Handle resort selection changes
  const handleResortChange = (value: string) => {
    const selectedResort = resorts.find(r => r.name === value);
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
            <Select onValueChange={handleResortChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Resort" : "اختر المنتجع"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white max-h-[300px]">
                {resorts.map((resort) => (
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
