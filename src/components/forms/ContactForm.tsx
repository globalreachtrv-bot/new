
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useContext, useState } from "react"
import { LanguageContext } from "../../context/LanguageContext"
import { toast } from "sonner"
import { supabase } from "@/integrations/supabase/client"
import { contactFormSchema, type ContactFormData } from "./contact-form/schema"
import { contactFormTranslations } from "./contact-form/translations"
import { PersonalInfoFields } from "./contact-form/PersonalInfoFields"
import { MessageField } from "./contact-form/MessageField"
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"

const ContactForm = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const currentLang = isEnglish ? 'en' : 'ar';
  const text = contactFormTranslations[currentLang];

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: ""
    },
  })

  async function onSubmit(values: ContactFormData) {
    setIsSubmitting(true);
    try {
      toast.info(isEnglish ? "Sending your message..." : "جاري إرسال رسالتك...");
      
      const { error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          ...values,
          formType: 'Contact Form'
        }
      });

      if (error) {
        throw error;
      }

      toast.success(text.success);
      form.reset();
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(text.error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-xl shadow-lg">
        <div className="space-y-6">
          <PersonalInfoFields form={form} text={text} />
          
          <Separator className="border-gray-200" />
          
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal text-lg font-medium text-gray-900">{text.email}</FormLabel>
                <FormControl>
                  <Input 
                    className="font-tajawal py-6 bg-white border-2 border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary" 
                    type="email" 
                    placeholder={text.email}
                    dir="ltr"
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-tajawal text-red-600" />
              </FormItem>
            )}
          />

          <Separator className="border-gray-200" />
          
          <MessageField form={form} text={text} />
        </div>
        
        <Button 
          type="submit" 
          className="w-full py-6 font-tajawal text-lg bg-primary hover:bg-primary/90 transition-colors"
          disabled={isSubmitting}
        >
          {isSubmitting ? (isEnglish ? "Sending..." : "جاري الإرسال...") : text.submit}
        </Button>
      </form>
    </Form>
  )
}

export default ContactForm;
