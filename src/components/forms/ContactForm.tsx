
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
import { useContext } from "react"
import { LanguageContext } from "../../App"
import { toast } from "sonner"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(8, {
    message: "Phone number must be at least 8 digits.",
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
      success: "Message sent successfully!"
    },
    ar: {
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      message: "الرسالة",
      submit: "إرسال الرسالة",
      success: "تم إرسال الرسالة بنجاح!"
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

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast.success(text.success)
    form.reset()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">{text.name}</FormLabel>
              <FormControl>
                <Input className="font-tajawal" placeholder={text.name} {...field} />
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
                <Input 
                  className="font-tajawal" 
                  type="email" 
                  placeholder={text.email}
                  dir="ltr"
                  {...field} 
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
              <FormLabel className="font-tajawal">{text.phone}</FormLabel>
              <FormControl>
                <Input 
                  className="font-tajawal" 
                  type="tel"
                  placeholder={text.phone}
                  dir="ltr"
                  {...field} 
                />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">{text.message}</FormLabel>
              <FormControl>
                <Textarea 
                  className="font-tajawal" 
                  placeholder={text.message}
                  {...field} 
                />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full py-6 font-tajawal text-lg">
          {text.submit}
        </Button>
      </form>
    </Form>
  )
}

export default ContactForm;
