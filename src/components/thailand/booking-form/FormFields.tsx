
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { PackageSelect } from "./PackageSelect";
import { FullNameField } from "./FullNameField";
import { EmailField } from "./EmailField";
import { PhoneField } from "./PhoneField";
import { GuestsField } from "./GuestsField";
import { TravelDateField } from "./TravelDateField";

interface FormFieldsProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  formLabels: {
    name: string;
    people: string;
    date: string;
    mobile: string;
    email: string;
  };
  selectedHotel?: any;
}

export const FormFields = ({ form, isEnglish, formLabels, selectedHotel }: FormFieldsProps) => {
  return (
    <div className="space-y-4">
      <PackageSelect 
        form={form} 
        isEnglish={isEnglish} 
        selectedHotel={selectedHotel}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FullNameField 
          form={form} 
          isEnglish={isEnglish} 
          label={formLabels.name} 
        />
        
        <PhoneField 
          form={form} 
          isEnglish={isEnglish} 
          label={formLabels.mobile} 
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <EmailField 
          form={form} 
          isEnglish={isEnglish} 
          label={formLabels.email} 
        />
        
        <GuestsField 
          form={form} 
          isEnglish={isEnglish} 
          label={formLabels.people} 
        />
      </div>
      
      <TravelDateField 
        form={form} 
        isEnglish={isEnglish} 
        label={formLabels.date} 
      />
    </div>
  );
};
