
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, packages, packagesAr } from "./types";

interface PackageSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const PackageSelect = ({ form, isEnglish }: PackageSelectProps) => {
  const packageList = isEnglish ? packages : packagesAr;

  const handlePackageChange = (value: string) => {
    const selectedPackage = packageList.find(p => p.name === value);
    form.setValue("packageType", value);
    if (selectedPackage) {
      form.setValue("price", selectedPackage.price);
    }
  };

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
            <Select onValueChange={handlePackageChange} defaultValue={field.value}>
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
              {isEnglish ? "Price (SAR)" : "السعر"}
            </FormLabel>
            <FormControl>
              <div className="relative">
                <Input 
                  readOnly
                  value={field.value || ""}
                  className="font-tajawal bg-gray-100 pr-8"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <img 
                    src="/lovable-uploads/e7d609a9-45d2-4f8c-9b19-fbd47f2adec3.png" 
                    alt="Currency" 
                    className="h-4 w-4" 
                  />
                </div>
              </div>
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
};
