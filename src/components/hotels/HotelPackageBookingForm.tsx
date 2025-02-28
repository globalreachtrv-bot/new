
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./package-booking-form/types";
import { PackageSelect } from "./package-booking-form/PackageSelect";
import { DatePicker } from "../cairo/booking-form/DatePicker";
import { PersonalInfoFields } from "../cairo/booking-form/PersonalInfoFields";
import { SubmitButton } from "./package-booking-form/SubmitButton";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export function HotelPackageBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  const [files, setFiles] = useState<File[]>([]);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: ""
    }
  });

  async function onSubmit(values: FormValues) {
    try {
      console.log("Submitting booking:", values);
      const formData = new FormData();
      formData.append('bookingData', JSON.stringify({
        ...values,
        formType: 'Hotel Package Booking'
      }));

      // Append files if any
      files.forEach((file, index) => {
        formData.append(`file${index}`, file);
      });
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: formData
      });
      
      if (error) throw error;
      
      toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
      form.reset();
      setFiles([]);
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast.error(isEnglish ? "Error sending booking request. Please try again." : "خطأ في إرسال طلب الحجز. يرجى المحاولة مرة أخرى.");
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
        <PackageSelect form={form} isEnglish={isEnglish} />
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <SubmitButton isEnglish={isEnglish} />
      </form>
    </Form>
  );
}
