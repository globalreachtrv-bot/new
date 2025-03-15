
import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { format } from "date-fns";
import { toast } from "sonner";
import { CalendarIcon, Users, Clock } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

const formSchema = z.object({
  requestType: z.string({
    required_error: "Please select a request type",
  }),
  travelDate: z.date({
    required_error: "Please select a travel date",
  }),
  duration: z.string({
    required_error: "Please enter the duration",
  }),
  guests: z.string({
    required_error: "Please enter the number of guests",
  }),
  email: z.string().email({
    message: "Please enter a valid email",
  }).optional().or(z.literal("")),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits",
  }),
});

type FormValues = z.infer<typeof formSchema>;

interface SpecialRequestFormProps {
  selectedProperty?: string;
}

export function SpecialRequestForm({ selectedProperty }: SpecialRequestFormProps) {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      requestType: selectedProperty || "",
      duration: "7",
      guests: "2",
      email: "",
      phone: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      console.log("Submitting special request:", values);
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: { 
          ...values, 
          formType: 'Special Request Booking',
          travelDate: format(values.travelDate, "yyyy-MM-dd")
        }
      });
      
      if (error) throw error;
      
      toast.success(isEnglish 
        ? "Request submitted successfully! We'll contact you soon." 
        : "تم إرسال الطلب بنجاح! سنتواصل معك قريبًا.");
      
      form.reset({
        requestType: selectedProperty || "",
        duration: "7",
        guests: "2",
        email: "",
        phone: "",
        travelDate: undefined
      });
    } catch (error) {
      console.error('Error submitting request:', error);
      toast.error(isEnglish 
        ? "Error submitting request. Please try again." 
        : "خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const propertyOptions = [
    isEnglish ? "Marbella Villas - Spain" : "فلل ماربيا - اسبانيا",
    isEnglish ? "Premium Resorts - Greece" : "منتجعات فاخرة - اليونان",
    isEnglish ? "Country Houses - Giethoorn Netherlands" : "بيوت ريفية - جيثورن هولندا",
    isEnglish ? "Zakopane Cottages - Poland" : "أكواخ زوكوباني - بولندا"
  ];

  const durationOptions = ["3", "5", "7", "10", "14", "30"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6 max-w-md mx-auto mt-8"
    >
      <h2 className="text-2xl font-bold font-tajawal text-primary mb-6 text-center">
        {isEnglish ? "Make a Special Request" : "تقديم طلب خاص"}
      </h2>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {/* Request Type */}
          <FormField
            control={form.control}
            name="requestType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Request Type" : "نوع الطلب"}
                </FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="bg-white/80">
                      <SelectValue placeholder={isEnglish ? "Select property type" : "اختر نوع العقار"} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {propertyOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Travel Date */}
          <FormField
            control={form.control}
            name="travelDate"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Travel Date" : "تاريخ السفر"}
                </FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full pl-3 text-left font-tajawal bg-white/80",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>{isEnglish ? "Select date" : "اختر التاريخ"}</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date()}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Duration */}
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Duration (days)" : "المدة (أيام)"}
                </FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="bg-white/80">
                      <SelectValue placeholder={isEnglish ? "Select duration" : "اختر المدة"} />
                      <Clock className="h-4 w-4 ml-2 text-muted-foreground" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {durationOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option} {isEnglish ? "days" : "أيام"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Guests */}
          <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Number of Guests" : "عدد الأفراد"}
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input 
                      {...field} 
                      type="number" 
                      min="1" 
                      className="pl-10 bg-white/80 font-tajawal"
                    />
                  </FormControl>
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Email (optional)" : "البريد الإلكتروني (اختياري)"}
                </FormLabel>
                <FormControl>
                  <Input {...field} type="email" className="bg-white/80 font-tajawal" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Phone */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Phone Number" : "رقم الجوال"}
                </FormLabel>
                <FormControl>
                  <Input {...field} type="tel" className="bg-white/80 font-tajawal" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full bg-accent hover:bg-accent/90 text-white font-tajawal text-lg mt-6"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              isEnglish ? "Submitting..." : "جاري الإرسال..."
            ) : (
              isEnglish ? "Request Now" : "اطلب الآن"
            )}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
