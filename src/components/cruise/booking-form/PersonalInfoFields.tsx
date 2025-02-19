
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./schema";

interface PersonalInfoFieldsProps {
  form: UseFormReturn<FormValues>;
  text: Record<string, string>;
  isEnglish: boolean;
}

export const PersonalInfoFields = ({ form, text, isEnglish }: PersonalInfoFieldsProps) => {
  return (
    <>
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">{text.name}</FormLabel>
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
            <FormLabel className="font-tajawal">{text.email}</FormLabel>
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
            <FormLabel className="font-tajawal">{text.phone}</FormLabel>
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
        name="numPersons"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">{text.numPersons}</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className="font-tajawal bg-white">
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="font-tajawal bg-white">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num.toString()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </>
  );
};
