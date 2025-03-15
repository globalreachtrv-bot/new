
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
          label={formLabels.name} 
          placeholder={isEnglish ? "Enter your full name" : "أدخل الاسم الكامل"}
        />
        
        <PhoneField 
          form={form}
          label={formLabels.mobile}
          placeholder={isEnglish ? "Enter your phone number" : "أدخل رقم الجوال"}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <EmailField 
          form={form}
          label={formLabels.email}
          placeholder={isEnglish ? "Enter your email" : "أدخل البريد الإلكتروني"}
        />
        
        <GuestsField 
          form={form}
          label={formLabels.people} 
        />
      </div>
      
      <TravelDateField 
        form={form}
        label={formLabels.date} 
      />
    </div>
  );
};
