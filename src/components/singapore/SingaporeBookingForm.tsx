
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "../london/booking-form/types";
import { PackageSelect } from "./booking-form/PackageSelect";
import { DatePicker } from "../london/booking-form/DatePicker";
import { PersonalInfoFields } from "../london/booking-form/PersonalInfoFields";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export function SingaporeBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      packageType: "",
      price: "",
      date: new Date(),
      fullName: "",
      email: "",
      phone: "",
      guests: "2",
    }
  });

  async function onSubmit(values: FormValues) {
    try {
      console.log("Submitting booking:", values);
      const formData = new FormData();
      formData.append('bookingData', JSON.stringify({
        ...values,
        formType: 'Singapore Package Booking'
      }));
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: formData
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
        <h2 className="text-2xl font-bold text-primary font-tajawal mb-4">
          {isEnglish ? "Book Your Singapore Adventure" : "احجز مغامرتك في سنغافورة"}
        </h2>
        <PackageSelect form={form} isEnglish={isEnglish} />
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <Button type="submit" className="w-full">
          {isEnglish ? "Submit Booking Request" : "إرسال طلب الحجز"}
        </Button>
      </form>
    </Form>
  );
}
