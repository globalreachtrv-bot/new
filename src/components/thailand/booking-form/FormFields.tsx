
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { PackageSelect } from "./PackageSelect";
import { TravelDateField } from "./TravelDateField";
import { GuestsField } from "./GuestsField";
import { FullNameField } from "./FullNameField";
import { EmailField } from "./EmailField";
import { PhoneField } from "./PhoneField";
import { FormField, FormItem, FormLabel, FormControl } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface FormFieldsProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  formLabels: {
    name: string;
    people: string;
    date: string;
    mobile: string;
    email: string;
    submit: string;
  };
  selectedPackageType?: string;
}

export const FormFields = ({ form, isEnglish, formLabels, selectedPackageType }: FormFieldsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-6">
        <PackageSelect 
          form={form} 
          isEnglish={isEnglish}
          selectedPackageType={selectedPackageType}
        />
        
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="block text-white mb-2 font-medium">
                {isEnglish ? "Price (SAR)" : "السعر (ريال)"}
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder={isEnglish ? "Enter price" : "أدخل السعر"}
                  className="bg-white/10 text-white border-white/30 placeholder:text-white/50"
                />
              </FormControl>
            </FormItem>
          )}
        />
        
        <TravelDateField 
          form={form}
          label={formLabels.date}
        />
      </div>
      
      <div className="space-y-6">
        <FullNameField 
          form={form}
          label={formLabels.name}
          placeholder={isEnglish ? "Your name" : "اسمك الكامل"}
        />
        
        <EmailField 
          form={form}
          label={formLabels.email}
          placeholder={isEnglish ? "Your email" : "بريدك الإلكتروني"}
        />
        
        <PhoneField 
          form={form}
          label={formLabels.mobile}
          placeholder={isEnglish ? "Your phone number" : "رقم هاتفك"}
        />
        
        <GuestsField 
          form={form}
          label={formLabels.people}
        />
      </div>
    </div>
  );
};
