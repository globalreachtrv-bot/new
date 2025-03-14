
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

interface SingaporePersonalInfoFieldsProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const SingaporePersonalInfoFields = ({ form, isEnglish }: SingaporePersonalInfoFieldsProps) => {
  const guestOptions = Array.from({ length: 10 }, (_, i) => String(i + 1));

  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg">
              {isEnglish ? "Full Name" : "الاسم الكامل"}
            </FormLabel>
            <FormControl>
              <Input className="font-tajawal" {...field} />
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
            <FormLabel className="font-tajawal text-lg">
              {isEnglish ? "Email" : "البريد الإلكتروني"}
            </FormLabel>
            <FormControl>
              <Input className="font-tajawal" type="email" {...field} />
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
            <FormLabel className="font-tajawal text-lg">
              {isEnglish ? "Phone Number" : "رقم الهاتف"}
            </FormLabel>
            <FormControl>
              <Input className="font-tajawal" {...field} />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="guests"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg">
              {isEnglish ? "Number of Guests" : "عدد الضيوف"}
            </FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className="font-tajawal">
                  <SelectValue placeholder={isEnglish ? "Select guests" : "اختر عدد الضيوف"} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {guestOptions.map((option) => (
                  <SelectItem key={option} value={option} className="font-tajawal">
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </div>
  );
};
