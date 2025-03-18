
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
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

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
      
      // Show success dialog instead of toast
      setShowSuccess(true);
      form.reset();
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

      {/* Success Dialog */}
      <AlertDialog open={showSuccess} onOpenChange={setShowSuccess}>
        <AlertDialogContent className="bg-white rounded-xl p-0 overflow-hidden max-w-md">
          <div className="bg-gradient-to-r from-[#33C3F0] to-blue-500 p-6">
            <AlertDialogHeader className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle2 className="h-16 w-16 text-white" />
              </div>
              <AlertDialogTitle className="text-white text-2xl font-tajawal">
                {isEnglish ? "Booking Request Submitted!" : "تم إرسال طلب الحجز!"}
              </AlertDialogTitle>
            </AlertDialogHeader>
          </div>
          <div className="p-6">
            <AlertDialogDescription className="text-center text-base mb-4">
              {isEnglish 
                ? "Thank you for your submission. A confirmation email has been sent to your inbox with all the details." 
                : "شكرًا لك على طلبك. تم إرسال رسالة تأكيد إلى بريدك الإلكتروني مع جميع التفاصيل."}
            </AlertDialogDescription>
            <div className="text-center text-sm text-gray-500 mb-4">
              {isEnglish 
                ? "Our team will review your booking and contact you shortly." 
                : "سيقوم فريقنا بمراجعة حجزك والاتصال بك قريبًا."}
            </div>
            <div className="flex justify-center">
              <Button 
                className="bg-gradient-to-r from-[#33C3F0] to-blue-500 hover:from-[#33C3F0]/90 hover:to-blue-600 transition-all duration-300 font-tajawal"
                onClick={() => setShowSuccess(false)}
              >
                {isEnglish ? "Close" : "إغلاق"}
              </Button>
            </div>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
