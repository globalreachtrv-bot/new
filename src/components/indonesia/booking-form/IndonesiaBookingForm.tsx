
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./types";
import { PackageSelect } from "./PackageSelect";
import { DatePicker } from "./DatePicker";
import { PersonalInfoFields } from "../../cairo/booking-form/PersonalInfoFields";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

interface IndonesiaBookingFormProps {
  selectedPackage?: { title: string; price: string } | null;
}

export function IndonesiaBookingForm({ selectedPackage }: IndonesiaBookingFormProps) {
  const { isEnglish } = useContext(LanguageContext);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: ""
    }
  });

  // Update form when a package is selected
  useEffect(() => {
    if (selectedPackage) {
      form.setValue("packageType", selectedPackage.title);
      form.setValue("price", selectedPackage.price);
    }
  }, [selectedPackage, form]);

  async function onSubmit(values: FormValues) {
    try {
      console.log("Submitting booking:", values);
      const formData = new FormData();
      formData.append('bookingData', JSON.stringify({
        ...values,
        formType: 'Indonesia Package Booking'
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
          {isEnglish ? "Book Your Indonesia Adventure" : "احجز مغامرتك في إندونيسيا"}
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
