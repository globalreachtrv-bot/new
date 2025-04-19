
import { useState, useEffect } from "react";
import { 
  Select, 
  SelectContent, 
  SelectGroup, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { PackageItem } from "@/data/packages2/types";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";

interface PackageSelectProps {
  packages?: PackageItem[];
  form: UseFormReturn<FormValues>;
  selectedPackage?: PackageItem | null;
  isEnglish?: boolean; // Added the isEnglish prop
}

export const PackageSelect = ({ packages, form, selectedPackage, isEnglish }: PackageSelectProps) => {
  const [packageOptions, setPackageOptions] = useState<PackageItem[]>([]);
  
  useEffect(() => {
    if (packages && packages.length > 0) {
      setPackageOptions(packages);
    }
  }, [packages]);
  
  useEffect(() => {
    if (selectedPackage) {
      form.setValue("packageId", selectedPackage.id.toString());
    }
  }, [selectedPackage, form]);

  return (
    <div className="space-y-2">
      <FormField
        control={form.control}
        name="packageId"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-base">
              {isEnglish ? "Choose Package" : "اختر الباقة"}
            </FormLabel>
            <FormControl>
              <Select 
                onValueChange={field.onChange} 
                defaultValue={field.value}
                value={field.value}
              >
                <SelectTrigger className="w-full bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder={isEnglish ? "Choose Package" : "اختر الباقة"} />
                </SelectTrigger>
                <SelectContent className="bg-[#2d3748] border-white/20 text-white">
                  <SelectGroup>
                    {packageOptions?.map((pkg) => (
                      <SelectItem 
                        key={`${pkg.id}-${pkg.title}-${pkg.duration}`} 
                        value={pkg.id.toString()}
                        className="focus:bg-[#3e4759] focus:text-white cursor-pointer"
                      >
                        {pkg.title} - {pkg.price}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
};
