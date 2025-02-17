
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { UseFormReturn } from "react-hook-form"
import { ContactFormData } from "./schema"

interface PersonalInfoFieldsProps {
  form: UseFormReturn<ContactFormData>
  text: Record<string, string>
}

export const PersonalInfoFields = ({ form, text }: PersonalInfoFieldsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg font-medium text-gray-900">{text.name}</FormLabel>
            <FormControl>
              <Input 
                className="font-tajawal py-6 bg-white border-2 border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary" 
                placeholder={text.name} 
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal text-red-600" />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal text-lg font-medium text-gray-900">{text.phone}</FormLabel>
            <FormControl>
              <Input 
                className="font-tajawal py-6 bg-white border-2 border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary" 
                type="tel"
                placeholder={text.phone}
                dir="ltr"
                {...field} 
              />
            </FormControl>
            <FormMessage className="font-tajawal text-red-600" />
          </FormItem>
        )}
      />
    </div>
  )
}
