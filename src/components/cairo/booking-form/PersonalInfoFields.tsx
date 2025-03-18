
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";

interface PersonalInfoFieldsProps {
  form: UseFormReturn<any>;
  isEnglish: boolean;
}

export function PersonalInfoFields({ form, isEnglish }: PersonalInfoFieldsProps) {
  const guestOptions = Array.from({ length: 10 }, (_, i) => String(i + 1));

  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg text-white">
              {isEnglish ? "Full Name" : "الاسم الكامل"}
            </FormLabel>
            <FormControl>
              <Input 
                className="font-tajawal bg-white/10 border-white/20 text-white placeholder:text-white/50"
                placeholder={isEnglish ? "Enter your full name" : "أدخل اسمك الكامل"}
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal text-red-300" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg text-white">
              {isEnglish ? "Email" : "البريد الإلكتروني"}
            </FormLabel>
            <FormControl>
              <Input 
                className="font-tajawal bg-white/10 border-white/20 text-white placeholder:text-white/50"
                placeholder={isEnglish ? "Enter your email address" : "أدخل بريدك الإلكتروني"}
                type="email"
                {...field}
              />
            </FormControl>
            <FormMessage className="font-tajawal text-red-300" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg text-white">
              {isEnglish ? "Phone Number" : "رقم الهاتف"}
            </FormLabel>
            <FormControl>
              <Input 
                className="font-tajawal bg-white/10 border-white/20 text-white placeholder:text-white/50"
                placeholder={isEnglish ? "Enter your phone number" : "أدخل رقم هاتفك"}
                {...field}
                dir="ltr"
              />
            </FormControl>
            <FormMessage className="font-tajawal text-red-300" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="guests"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg text-white">
              {isEnglish ? "Number of Guests" : "عدد الضيوف"}
            </FormLabel>
            <FormControl>
              <select 
                className="w-full font-tajawal bg-white/10 border border-white/20 text-white p-2 rounded-md"
                {...field}
              >
                {guestOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </FormControl>
            <FormMessage className="font-tajawal text-red-300" />
          </FormItem>
        )}
      />
    </div>
  );
}
