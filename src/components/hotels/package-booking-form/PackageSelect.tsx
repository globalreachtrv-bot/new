
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, getPackages } from "./types";
import { useEffect } from "react";

interface PackageSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedPackage?: { title: string; price: string } | null;
}

export const PackageSelect = ({ form, isEnglish, selectedPackage }: PackageSelectProps) => {
  const packages = getPackages(isEnglish);

  const handlePackageChange = (value: string) => {
    const selectedPackage = packages.find(p => p.name === value);
    form.setValue("hotel", value);
    if (selectedPackage) {
      form.setValue("price", selectedPackage.price);
      form.setValue("days", selectedPackage.days);
    }
  };

  // Update form when selectedPackage changes
  useEffect(() => {
    if (selectedPackage) {
      form.setValue("hotel", selectedPackage.title);
      form.setValue("price", selectedPackage.price);
      
      // Find the package days
      const matchedPackage = packages.find(p => p.name === selectedPackage.title);
      if (matchedPackage) {
        form.setValue("days", matchedPackage.days);
      }
    }
  }, [selectedPackage, form, packages]);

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
            <Select onValueChange={handlePackageChange} defaultValue={field.value} value={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Package" : "اختر الباكج"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-white max-h-[300px]">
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
              {isEnglish ? "Price" : "السعر"}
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
