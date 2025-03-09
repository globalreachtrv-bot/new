
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "@/components/moscow/booking-form/types";
import { DatePicker } from "./booking-form/DatePicker";
import { PersonalInfoFields } from "@/components/moscow/booking-form/PersonalInfoFields";
import { HotelSelect } from "./booking-form/HotelSelect";
import { SubmitButton } from "@/components/moscow/booking-form/SubmitButton";
import { supabase } from "@/integrations/supabase/client";

interface RussiaBookingFormProps {
  formLabels: any;
  onSubmit: (formData: any) => void;
  bookings: any[];
  isEnglish: boolean;
  hotels: any[];
  selectedHotel?: { title: string; price: string } | null;
}

export function RussiaBookingForm({ 
  formLabels, 
  onSubmit, 
  bookings, 
  isEnglish,
  hotels,
  selectedHotel
}: RussiaBookingFormProps) {
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hotel: "",
      price: "",
      date: new Date(),
      checkOut: new Date(new Date().setDate(new Date().getDate() + 10)),
      fullName: "",
      email: "",
      phone: "",
      guests: "2",
    },
  });

  async function handleSubmit(values: FormValues) {
    try {
      setSubmitting(true);
      
      // Add booking to Supabase
      const { error } = await supabase
        .from('bookings')
        .insert({
          hotel: values.hotel,
          price: values.price,
          check_in_date: values.date,
          check_out_date: values.checkOut,
          full_name: values.fullName,
          email: values.email,
          phone: values.phone,
          guests: values.guests,
          destination: 'Russia',
          form_type: 'russia-tour'
        });

      if (error) throw error;
      
      // Call the parent onSubmit function
      onSubmit(values);

      // Show success toast
      toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
      
      // Reset form
      form.reset({
        hotel: "",
        price: "",
        date: new Date(),
        checkOut: new Date(new Date().setDate(new Date().getDate() + 10)),
        fullName: "",
        email: "",
        phone: "",
        guests: "2",
      });
    } catch (error) {
      console.error("Error submitting booking:", error);
      toast.error(isEnglish ? "Error sending booking. Please try again." : "حدث خطأ في إرسال الحجز. يرجى المحاولة مرة أخرى.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div id="booking-form" className="bg-white rounded-lg shadow-lg p-6 mb-10">
      <h2 className="text-2xl font-bold mb-6 text-center font-tajawal">
        {isEnglish ? "Book Your Russia Tour" : "احجز جولتك في روسيا"}
      </h2>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <HotelSelect 
            form={form} 
            isEnglish={isEnglish} 
            selectedHotel={selectedHotel}
            packages={hotels.map(h => ({ 
              name: h.title, 
              price: h.description.split('\n').find((line: string) => 
                (line.includes('SAR') || line.includes('ريال'))) || ""
            }))} 
          />

          <DatePicker form={form} isEnglish={isEnglish} />
          
          <PersonalInfoFields form={form} isEnglish={isEnglish} />
          
          <SubmitButton isEnglish={isEnglish} isLoading={submitting} />
        </form>
      </Form>
    </div>
  );
}
