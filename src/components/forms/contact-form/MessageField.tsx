
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import { UseFormReturn } from "react-hook-form"
import { ContactFormData } from "./schema"

interface MessageFieldProps {
  form: UseFormReturn<ContactFormData>
  text: Record<string, string>
}

export const MessageField = ({ form, text }: MessageFieldProps) => {
  return (
    <FormField
      control={form.control}
      name="message"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="font-tajawal text-lg font-medium text-gray-900">{text.message}</FormLabel>
          <FormControl>
            <Textarea 
              className="font-tajawal min-h-[150px] bg-white border-2 border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary" 
              placeholder={text.message}
              {...field} 
            />
          </FormControl>
          <FormMessage className="font-tajawal text-red-600" />
        </FormItem>
      )}
    />
  )
}
