
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, getPackages } from "./types";

interface PackageSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const PackageSelect = ({ form, isEnglish }: PackageSelectProps) => {
  const packages = getPackages(isEnglish);

  const handlePackageChange = (value: string) => {
    const selectedPackage = packages.find(p => p.name === value);
    form.setValue("hotel", value);
    if (selectedPackage) {
      form.setValue("price", selectedPackage.price);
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
              {isEnglish ? "Select Package" : "اختر الباكج"}
            </FormLabel>
            <Select onValueChange={handlePackageChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Package" : "اختر الباكج"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white max-h-[300px]">
                {packages.map((pkg) => (
                  <SelectItem key={pkg.name} value={pkg.name} className="font-tajawal">
                    {pkg.name} - {pkg.price}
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
              {isEnglish ? "Price" : "السعر"}
            </FormLabel>
            <FormControl>
              <Input 
                readOnly
                value={field.value ? field.value : ""}
                className="font-tajawal bg-gray-100"
              />
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
};
