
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
import { Send, CheckCircle2 } from "lucide-react";
import { SuccessDialog } from "@/components/ui/success-dialog";
import { mockSendEmail } from "@/utils/mockEmailService";

interface IndonesiaBookingFormProps {
  selectedPackage?: { title: string; price: string } | null;
}

export function IndonesiaBookingForm({ selectedPackage }: IndonesiaBookingFormProps) {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      packageType: "",
      email: "",
      price: "",
      date: new Date(),
      fullName: "",
      phone: "",
      guests: "2"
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
      
      // Use our mock email service for testing purposes
      await mockSendEmail({
        ...values,
        formType: 'Indonesia Package Booking'
      });
      
      // Show success dialog
      setShowSuccess(true);
      form.reset({
        packageType: "",
        email: "",
        price: "",
        date: new Date(),
        fullName: "",
        phone: "",
        guests: "2"
      });
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast.error(isEnglish ? "Error sending booking request. Please try again." : "خطأ في إرسال طلب الحجز. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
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

      <SuccessDialog 
        open={showSuccess} 
        onOpenChange={setShowSuccess} 
        title={isEnglish ? "Indonesia Booking Confirmed!" : "تم تأكيد حجز إندونيسيا!"}
        description={isEnglish 
          ? "Thank you for your booking! We've sent a confirmation email with all the details of your Indonesia adventure."
          : "شكرًا لك على حجزك! لقد أرسلنا رسالة تأكيد بجميع تفاصيل مغامرتك في إندونيسيا."
        }
      />
    </>
  );
}
