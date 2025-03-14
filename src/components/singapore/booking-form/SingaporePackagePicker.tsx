
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface SingaporePackagePickerProps {
  form: UseFormReturn<FormValues>;
  packages: { name: string; price: string }[];
  isEnglish: boolean;
}

export const SingaporePackagePicker = ({ form, packages, isEnglish }: SingaporePackagePickerProps) => {
  const handlePackageChange = (value: string) => {
    const selectedPackage = packages.find((p) => p.name === value);
    if (selectedPackage) {
      form.setValue("packageType", value);
      form.setValue("price", selectedPackage.price);
    }
  };

  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="packageType"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg">
              {isEnglish ? "Select Package" : "اختر الباقة"}
            </FormLabel>
            <FormControl>
              <Select
                onValueChange={(value) => {
                  field.onChange(value);
                  handlePackageChange(value);
                }}
                value={field.value}
              >
                <SelectTrigger className="font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Choose a package" : "اختر باقة"} />
                </SelectTrigger>
                <SelectContent>
                  {packages.map((pkg) => (
                    <SelectItem key={pkg.name} value={pkg.name} className="font-tajawal">
                      {pkg.name} - {pkg.price} ﷼
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </div>
  );
};
