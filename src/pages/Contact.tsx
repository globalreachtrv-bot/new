
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  phone: z.string().regex(/^966[0-9]{9}$/, {
    message: "Phone number must start with 966 followed by 9 digits",
  }),
  subject: z.string({
    required_error: "Please select a subject.",
  }),
  nationality: z.string({
    required_error: "Please select your nationality.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();

  const content = {
    en: {
      title: "Contact Us",
      subtitle: "We're here to help and answer any question you might have",
      form: {
        name: "Name",
        phone: "Phone Number",
        subject: "Subject",
        nationality: "Nationality",
        message: "Your Message",
        submit: "Send Message",
        subjects: {
          hotels: "Hotels",
          flights: "Flights",
          visas: "Visas",
          cars: "Car Rental",
          packages: "Travel Packages"
        }
      },
      success: "Message sent successfully!",
      error: "Failed to send message. Please try again."
    },
    ar: {
      title: "اتصل بنا",
      subtitle: "نحن هنا للمساعدة والإجابة على أي سؤال لديك",
      form: {
        name: "الاسم",
        phone: "رقم الهاتف",
        subject: "الموضوع",
        nationality: "الجنسية",
        message: "رسالتك",
        submit: "إرسال الرسالة",
        subjects: {
          hotels: "الفنادق",
          flights: "الطيران",
          visas: "التأشيرات",
          cars: "تأجير السيارات",
          packages: "الباقات السياحية"
        }
      },
      success: "تم إرسال الرسالة بنجاح!",
      error: "فشل إرسال الرسالة. يرجى المحاولة مرة أخرى."
    }
  };

  const countries = [
    "Saudi Arabia",
    "United Arab Emirates",
    "Kuwait",
    "Bahrain",
    "Qatar",
    "Oman",
    "Egypt",
    "Jordan",
    "Lebanon",
    "United States",
    "United Kingdom",
    "Germany",
    "France",
    "Italy",
    "Spain",
    // Add more countries as needed
  ];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "966",
      subject: "",
      nationality: "",
      message: "",
    },
  });

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: text.success,
      duration: 3000,
    });
    form.reset();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-tajawal">{text.form.name}</FormLabel>
                    <FormControl>
                      <Input {...field} className="font-tajawal" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-tajawal">{text.form.phone}</FormLabel>
                    <FormControl>
                      <Input {...field} className="font-tajawal" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-tajawal">{text.form.subject}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="font-tajawal">
                          <SelectValue placeholder=" " />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="hotels">{text.form.subjects.hotels}</SelectItem>
                        <SelectItem value="flights">{text.form.subjects.flights}</SelectItem>
                        <SelectItem value="visas">{text.form.subjects.visas}</SelectItem>
                        <SelectItem value="cars">{text.form.subjects.cars}</SelectItem>
                        <SelectItem value="packages">{text.form.subjects.packages}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nationality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-tajawal">{text.form.nationality}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="font-tajawal">
                          <SelectValue placeholder=" " />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country} value={country.toLowerCase()}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-tajawal">{text.form.message}</FormLabel>
                    <FormControl>
                      <Textarea {...field} className="font-tajawal" rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full font-tajawal">
                {text.form.submit}
              </Button>
            </form>
          </Form>
        </div>
      </main>
    </div>
  );
};

export default Contact;
