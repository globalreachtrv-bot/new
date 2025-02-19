
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface PersonalInfoFieldsProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const PersonalInfoFields = ({ form, isEnglish }: PersonalInfoFieldsProps) => {
  return (
    <div className="space-y-6">
      <FormField
        control={form.control}
        name="fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">
              {isEnglish ? "Full Name" : "الاسم الكامل"}
            </FormLabel>
            <FormControl>
              <Input 
                placeholder={isEnglish ? "Full Name" : "الاسم الكامل"} 
                className="font-tajawal bg-white" 
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={form.control}
          name="guests"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">
                {isEnglish ? "Number of Guests" : "عدد الضيوف"}
              </FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  min="1" 
                  placeholder={isEnglish ? "Number of Guests" : "عدد الضيوف"} 
                  className="font-tajawal bg-white" 
                  {...field} 
                />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">
                {isEnglish ? "Phone Number" : "رقم الجوال"}
              </FormLabel>
              <FormControl>
                <Input 
                  type="tel" 
                  placeholder={isEnglish ? "Phone Number" : "رقم الجوال"} 
                  className="font-tajawal bg-white" 
                  {...field} 
                />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">
              {isEnglish ? "Email (Optional)" : "البريد الإلكتروني (اختياري)"}
            </FormLabel>
            <FormControl>
              <Input 
                type="email" 
                placeholder={isEnglish ? "Email" : "البريد الإلكتروني"} 
                className="font-tajawal bg-white" 
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </div>
  );
};
