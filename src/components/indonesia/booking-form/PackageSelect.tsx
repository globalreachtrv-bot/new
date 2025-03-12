
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues, packages, packagesAr } from "./types";
import { motion } from "framer-motion";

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
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      <FormField
        control={form.control}
        name="packageType"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-white">
              {isEnglish ? "Select Package" : "اختر الباكج"}
            </FormLabel>
            <Select onValueChange={handlePackageChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className="bg-white/10 backdrop-blur-md border-white/30 text-white font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select Package" : "اختر الباكج"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="bg-slate-800 text-white border-white/20">
                {packageList.map((pkg) => (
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
    </motion.div>
  );
};
