
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, getPackageOptions } from "./types";
import { useEffect } from "react";
import { PackageItem } from "@/data/packages2Content";
import { useIsMobile } from "@/hooks/use-mobile";

interface PackageSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedPackage?: PackageItem | null;
}

export const PackageSelect = ({ form, isEnglish, selectedPackage }: PackageSelectProps) => {
  const packageOptions = getPackageOptions(isEnglish);
  const isMobile = useIsMobile();

  const handlePackageChange = (value: string) => {
    const selectedPackage = packageOptions.find(p => p.name === value);
    form.setValue("packageType", value);
    if (selectedPackage) {
      form.setValue("price", selectedPackage.price);
    }
  };

  // Update form when selectedPackage changes
  useEffect(() => {
    if (selectedPackage) {
      form.setValue("packageType", selectedPackage.title);
      form.setValue("price", selectedPackage.price.replace(' ريال', ''));
    }
  }, [selectedPackage, form]);

  return (
    <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
      <FormField
        control={form.control}
        name="packageType"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-white">
              {isEnglish ? "Select Package" : "اختر الباكج"}
            </FormLabel>
            <Select onValueChange={handlePackageChange} value={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white/10 backdrop-blur-md border-white/30 text-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Package" : "اختر الباكج"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-slate-800 text-white border-white/20">
                {packageOptions.map((pkg) => (
                  <SelectItem key={pkg.name} value={pkg.name} className="font-tajawal focus:bg-white/20 focus:text-white">
                    {pkg.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage className="font-tajawal text-red-300" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="price"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-white">
              {isEnglish ? "Price (SAR)" : "السعر (ريال)"}
            </FormLabel>
            <FormControl>
              <Input 
                readOnly
                value={field.value ? `${field.value} ${isEnglish ? "SAR" : "ريال"}` : ""}
                className="font-tajawal bg-white/10 backdrop-blur-md border-white/30 text-white"
              />
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
};
