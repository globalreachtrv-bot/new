
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface PersonalInfoFieldsProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const PersonalInfoFields = ({ form, isEnglish }: PersonalInfoFieldsProps) => {
  const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8"];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">
                {isEnglish ? "Full Name" : "الاسم الكامل"}
              </FormLabel>
              <FormControl>
                <Input className="bg-white font-tajawal" {...field} />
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
              <FormLabel className="font-tajawal">
                {isEnglish ? "Email" : "البريد الإلكتروني"}
              </FormLabel>
              <FormControl>
                <Input className="bg-white font-tajawal" type="email" {...field} />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">
                {isEnglish ? "Phone Number" : "رقم الهاتف"}
              </FormLabel>
              <FormControl>
                <Input className="bg-white font-tajawal" {...field} />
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
              <FormLabel className="font-tajawal">
                {isEnglish ? "Number of Guests" : "عدد الضيوف"}
              </FormLabel>
              <Select defaultValue={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="bg-white font-tajawal">
                    <SelectValue placeholder={isEnglish ? "Select number of guests" : "اختر عدد الضيوف"} />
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
    </div>
  );
};
