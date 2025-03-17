
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { FormValues, getPackageOptions } from "./types";
import { PackageItem } from "@/data/packages2/types";

interface PackageSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedPackage?: PackageItem | null;
}

export function PackageSelect({ form, isEnglish, selectedPackage }: PackageSelectProps) {
  const packageOptions = getPackageOptions(isEnglish);

  return (
    <FormField
      control={form.control}
      name="packageType"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-white">
            {isEnglish ? "Choose Package" : "اختر الباقة"}
          </FormLabel>
          <Select
            onValueChange={(value) => {
              field.onChange(value);
              const selectedOption = packageOptions.find(opt => opt.name === value);
              if (selectedOption) {
                form.setValue("price", selectedOption.price);
              }
            }}
            defaultValue={field.value}
            value={field.value}
          >
            <FormControl>
              <SelectTrigger className="bg-white/10 border-white/20 text-white">
                <SelectValue placeholder={isEnglish ? "Select a package" : "اختر باقة سياحية"} />
              </SelectTrigger>
            </FormControl>
            <SelectContent className="bg-white/90 backdrop-blur-md border-white/20">
              {packageOptions.map((option, index) => (
                <SelectItem key={index} value={option.name}>
                  {option.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
