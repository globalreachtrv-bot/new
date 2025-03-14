
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { UseFormReturn } from "react-hook-form";
import { FormValues, packageOptions, packageOptionsAr } from "./types";
import { CheckCircle, Package } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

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
            {isEnglish ? "Select Package" : "اختر الباقة"}
          </FormLabel>
          <FormControl>
            <div className="space-y-3">
              {options.map((option) => (
                <motion.div
                  key={option.value}
                  className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedPackage === option.value
                      ? "bg-gradient-to-r from-green-500/30 to-green-600/20 border-green-400/50"
                      : "bg-white/10 border-white/20 hover:bg-white/15"
                  }`}
                  onClick={() => handlePackageSelect(option.value)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex-1">
                    <p className="text-white font-medium">{option.label}</p>
                  </div>
                  {selectedPackage === option.value ? (
                    <CheckCircle className="h-5 w-5 text-green-400" />
                  ) : (
                    <Package className="h-5 w-5 text-white/70" />
                  )}
                </motion.div>
              ))}
            </div>
          </FormControl>
          <FormMessage className="text-red-400 text-sm mt-1" />
        </FormItem>
      )}
    />
  );
};
