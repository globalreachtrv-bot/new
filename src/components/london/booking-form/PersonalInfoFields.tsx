
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface PersonalInfoFieldsProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const PersonalInfoFields = ({ form, isEnglish }: PersonalInfoFieldsProps) => {
  // Determine if we should use London-specific field names or general ones
  const useLondonFields = form.getValues("name") !== undefined;
  const nameField = useLondonFields ? "name" : "fullName";
  const guestsField = useLondonFields ? "adults" : "guests";

  return (
    <>
      <FormField
        control={form.control}
        name={nameField as "name" | "fullName"}
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">{isEnglish ? "Full Name" : "الاسم الكامل"}</FormLabel>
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
            <FormLabel className="font-tajawal">{isEnglish ? "Email" : "البريد الإلكتروني"}</FormLabel>
            <FormControl>
              <Input type="email" className="font-tajawal" dir="ltr" {...field} />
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
            <FormLabel className="font-tajawal">{isEnglish ? "Phone Number" : "رقم الهاتف"}</FormLabel>
            <FormControl>
              <Input 
                type="tel"
                dir="ltr"
                className="font-tajawal"
                placeholder="+966 51 234 5678"
                {...field}
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name={guestsField as "adults" | "guests"}
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">{isEnglish ? "Number of Guests" : "عدد الضيوف"}</FormLabel>
            <FormControl>
              <Input 
                type="number" 
                min="1"
                className="font-tajawal" 
                {...field}
              />
            </FormControl>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      {useLondonFields && (
        <FormField
          control={form.control}
          name="children"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">{isEnglish ? "Number of Children" : "عدد الأطفال"}</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  min="0"
                  className="font-tajawal" 
                  {...field}
                />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
      )}
    </>
  );
};
