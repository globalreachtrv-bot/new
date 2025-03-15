
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { UseFormReturn } from "react-hook-form";
import { FormValues, packageOptions, packageOptionsAr } from "./types";
import { useState } from "react";
import { PackageOption } from "./PackageOption";

interface PackageSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const PackageSelect = ({ form, isEnglish }: PackageSelectProps) => {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const options = isEnglish ? packageOptions : packageOptionsAr;

  const handlePackageSelect = (value: string) => {
    setSelectedPackage(value);
    form.setValue("packageType", value);
  };

  return (
    <FormField
      control={form.control}
      name="packageType"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="block text-white mb-2 font-medium">
            {isEnglish ? "Select Package" : "اختر الباكج"}
          </FormLabel>
          <FormControl>
            <div className="space-y-3">
              {options.map((option) => (
                <PackageOption
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  isSelected={selectedPackage === option.value}
                  onSelect={() => handlePackageSelect(option.value)}
                />
              ))}
            </div>
          </FormControl>
          <FormMessage className="text-red-400 text-sm mt-1" />
        </FormItem>
      )}
    />
  );
};
