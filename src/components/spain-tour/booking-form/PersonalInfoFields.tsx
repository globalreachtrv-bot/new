
import { useContext } from "react";
import { LanguageContext } from "../../../App";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "@/components/poland-tour/form/types";

interface PersonalInfoFieldsProps {
  form: UseFormReturn<FormValues>;
}

export const PersonalInfoFields = ({ form }: PersonalInfoFieldsProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <>
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-white">
              {isEnglish ? "Full Name" : "الاسم الكامل"}
            </FormLabel>
            <FormControl>
              <Input 
                placeholder={isEnglish ? "Full Name" : "الاسم الكامل"} 
                className="font-tajawal bg-white/10 backdrop-blur-md border-white/30 text-white" 
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="people"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-white">
              {isEnglish ? "Number of People" : "عدد الأشخاص"}
            </FormLabel>
            <FormControl>
              <Input 
                type="number" 
                min="1" 
                placeholder={isEnglish ? "Number of People" : "عدد الأشخاص"} 
                className="font-tajawal bg-white/10 backdrop-blur-md border-white/30 text-white" 
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="mobile"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-white">
              {isEnglish ? "Mobile Number" : "رقم الجوال"}
            </FormLabel>
            <FormControl>
              <Input 
                type="tel" 
                placeholder={isEnglish ? "Mobile Number" : "رقم الجوال"} 
                className="font-tajawal bg-white/10 backdrop-blur-md border-white/30 text-white" 
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-white">
              {isEnglish ? "Email (Optional)" : "البريد الإلكتروني (اختياري)"}
            </FormLabel>
            <FormControl>
              <Input 
                type="email" 
                placeholder={isEnglish ? "Email" : "البريد الإلكتروني"} 
                className="font-tajawal bg-white/10 backdrop-blur-md border-white/30 text-white" 
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </>
  );
};
