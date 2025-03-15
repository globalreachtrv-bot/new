
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface PersonalInfoFieldsProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export function PersonalInfoFields({ form, isEnglish }: PersonalInfoFieldsProps) {
  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">
              {isEnglish ? "Full Name" : "الاسم الكامل"}
            </FormLabel>
            <FormControl>
              <Input placeholder={isEnglish ? "Enter your name" : "أدخل اسمك"} {...field} className="font-tajawal" />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">
                {isEnglish ? "Email Address" : "البريد الإلكتروني"}
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder={isEnglish ? "Enter your email" : "أدخل بريدك الإلكتروني"} 
                  {...field} 
                  className="font-tajawal" 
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
                {isEnglish ? "Phone Number" : "رقم الهاتف"}
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder={isEnglish ? "Enter your phone number" : "أدخل رقم هاتفك"} 
                  {...field} 
                  className="font-tajawal" 
                />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
      </div>
      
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
                placeholder={isEnglish ? "Number of guests" : "عدد الضيوف"} 
                {...field} 
                className="font-tajawal" 
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </div>
  );
}
