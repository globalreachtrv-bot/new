
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./booking-form/types";
import { HotelSelect } from "./booking-form/HotelSelect";
import { DatePicker } from "./booking-form/DatePicker";
import { PersonalInfoFields } from "./booking-form/PersonalInfoFields";
import { SubmitButton } from "./booking-form/SubmitButton";

export function LondonHotelBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: "",
    },
  });

  function onSubmit(values: FormValues) {
    console.log(values);
    toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
        <HotelSelect form={form} isEnglish={isEnglish} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DatePicker form={form} isEnglish={isEnglish} />
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Full Name" : "الاسم الكامل"}
                </FormLabel>
                <FormControl>
                  <Input 
                    placeholder={isEnglish ? "Full Name" : "الاسم الكامل"} 
                    className="font-tajawal bg-white" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-tajawal" />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Number of Guests" : "عدد الضيوف"}
                </FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    min="1" 
                    placeholder={isEnglish ? "Number of Guests" : "عدد الضيوف"} 
                    className="font-tajawal bg-white" 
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
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Phone Number" : "رقم الجوال"}
                </FormLabel>
                <FormControl>
                  <Input 
                    type="tel" 
                    placeholder={isEnglish ? "Phone Number" : "رقم الجوال"} 
                    className="font-tajawal bg-white" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-tajawal" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">
                {isEnglish ? "Email (Optional)" : "البريد الإلكتروني (اختياري)"}
              </FormLabel>
              <FormControl>
                <Input 
                  type="email" 
                  placeholder={isEnglish ? "Email" : "البريد الإلكتروني"} 
                  className="font-tajawal bg-white" 
                  {...field} 
                />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />

        <SubmitButton isEnglish={isEnglish} />
      </form>
    </Form>
  );
}
