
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
import { motion } from "framer-motion";
import { Send } from "lucide-react";

interface IndonesiaBookingFormProps {
  selectedPackage?: { title: string; price: string } | null;
}

export function IndonesiaBookingForm({ selectedPackage }: IndonesiaBookingFormProps) {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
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
      setIsSubmitting(true);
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
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-2"
        >
          <h2 className="text-2xl font-bold text-white font-tajawal mb-6">
            {isEnglish ? "Book Your Indonesia Adventure" : "احجز مغامرتك في إندونيسيا"}
          </h2>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 space-y-6">
            <PackageSelect form={form} isEnglish={isEnglish} />
            <DatePicker form={form} isEnglish={isEnglish} />
            <PersonalInfoFields form={form} isEnglish={isEnglish} />
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-[#33C3F0] to-blue-500 hover:from-[#33C3F0]/90 hover:to-blue-600 transition-all duration-300 font-tajawal"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                isEnglish ? "Processing..." : "جاري المعالجة..."
              ) : (
                <>
                  {isEnglish ? "Submit Booking Request" : "إرسال طلب الحجز"}
                  <Send className="ms-2 w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </form>
    </Form>
  );
}
