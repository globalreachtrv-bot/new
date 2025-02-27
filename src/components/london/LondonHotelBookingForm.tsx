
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
import { supabase } from "@/integrations/supabase/client";

export function LondonHotelBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: "",
      nights: "1",
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      console.log("Submitting booking:", values);
      
      const formData = new FormData();
      formData.append('bookingData', JSON.stringify({ ...values, formType: 'London Hotel Booking' }));

      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: formData,
      });

      if (error) throw error;

      toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
      form.reset();
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast.error(isEnglish ? "Error sending booking request. Please try again." : "خطأ في إرسال طلب الحجز. يرجى المحاولة مرة أخرى.");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
        <HotelSelect form={form} isEnglish={isEnglish} />
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <SubmitButton isEnglish={isEnglish} />
      </form>
    </Form>
  );
}
