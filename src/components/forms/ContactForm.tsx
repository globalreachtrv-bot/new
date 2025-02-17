
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { useContext } from "react"
import { LanguageContext } from "../../App"
import { toast } from "sonner"
import { supabase } from "@/integrations/supabase/client"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  phone: z.string().min(8, {
    message: "Phone number must be at least 8 digits.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
})

const ContactForm = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      message: "Message",
      submit: "Send Message",
      success: "Message sent successfully! We'll get back to you soon.",
      error: "There was an error sending your message. Please try again."
    },
    ar: {
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      message: "الرسالة",
      submit: "إرسال الرسالة",
      success: "تم إرسال رسالتك بنجاح! سنعود إليك قريباً.",
      error: "حدث خطأ في إرسال رسالتك. يرجى المحاولة مرة أخرى."
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: ""
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const { data: { publicUrl } } = await supabase
        .from('send-contact-email')
        .select('url')
        .single();

      const response = await fetch(`${publicUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...values,
          formType: 'Contact Form'
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      toast.success(text.success);
      form.reset();
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(text.error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-xl shadow-lg">
        <div className="space-y-6">
          {/* First Section - Name and Phone */}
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

          <Separator className="border-gray-200" />

          {/* Second Section - Email */}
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

          {/* Third Section - Message */}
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
        </div>
        
        <Button 
          type="submit" 
          className="w-full py-6 font-tajawal text-lg bg-primary hover:bg-primary/90 transition-colors"
        >
          {text.submit}
        </Button>
      </form>
    </Form>
  )
}

export default ContactForm;
