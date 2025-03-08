
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "../london/booking-form/types";
import { ResortSelect } from "./booking-form/ResortSelect";
import { DatePicker } from "../london/booking-form/DatePicker";
import { PersonalInfoFields } from "../london/booking-form/PersonalInfoFields";
import { supabase } from "@/integrations/supabase/client";

export function BaliBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resort: "",
      price: "",
      date: new Date(),
      fullName: "",
      email: "",
      phone: "",
      guests: "2",
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      console.log("Submitting booking:", values);
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: { ...values, formType: 'Bali Resort Booking' }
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
        <ResortSelect form={form} isEnglish={isEnglish} />
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <button 
          type="submit" 
          className="w-full bg-[#ea384c] hover:bg-[#ea384c]/90 text-white rounded-md py-3 font-tajawal text-lg transition-colors"
        >
          {isEnglish ? "Send Request" : "إرسال الطلب"}
        </button>
      </form>
    </Form>
  );
}
