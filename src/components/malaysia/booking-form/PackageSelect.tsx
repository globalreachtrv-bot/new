
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, packages, packagesAr } from "./types";
import { useEffect } from "react";

interface PackageSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedPackage?: { title: string; price: string } | null;
}

export const PackageSelect = ({ form, isEnglish, selectedPackage }: PackageSelectProps) => {
  const packageList = isEnglish ? packages : packagesAr;

  // Handle package selection changes
  const handlePackageChange = (value: string) => {
    const selectedPackage = packageList.find(p => p.name === value);
    form.setValue("packageType", value);
    if (selectedPackage) {
      form.setValue("price", selectedPackage.price);
    }
  };

  // Update form when selectedPackage changes
  useEffect(() => {
    if (selectedPackage) {
      form.setValue("packageType", selectedPackage.title);
      form.setValue("price", selectedPackage.price);
    }
  }, [selectedPackage, form]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FormField
        control={form.control}
        name="packageType"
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
                {packageList.map((pkg) => (
                  <SelectItem key={pkg.name} value={pkg.name} className="font-tajawal">
                    {pkg.name}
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
