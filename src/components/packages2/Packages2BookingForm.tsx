
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./booking-form/types";
import { PackageSelect } from "./booking-form/PackageSelect";
import { DatePicker } from "./booking-form/DatePicker";
import { PersonalInfoFields } from "../cairo/booking-form/PersonalInfoFields";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { PackageItem } from "@/data/packages2Content";
import { useIsMobile } from "@/hooks/use-mobile";
import { SuccessDialog } from "@/components/ui/success-dialog";

interface Packages2BookingFormProps {
  selectedPackage?: PackageItem | null;
}

export function Packages2BookingForm({
  selectedPackage
}: Packages2BookingFormProps) {
  const {
    isEnglish
  } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const isMobile = useIsMobile();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      packageType: "",
      price: "",
      date: new Date(),
      fullName: "",
      email: "",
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
      const formData = new FormData();
      formData.append('bookingData', JSON.stringify({
        ...values,
        formType: 'Package Booking'
      }));
      
      // Simulate API call delay for now
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success dialog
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
            <h2 className={`text-2xl font-bold text-white font-tajawal mb-6 ${isMobile ? 'px-4 my-6' : 'py-0 px-[234px] my-[29px] mx-[143px]'}`}>
              {isEnglish ? "Book Your Package" : "احجز الباقة السياحية"}
            </h2>
            <div className={`bg-white/10 backdrop-blur-md rounded-xl border border-white/20 space-y-6 ${isMobile ? 'p-4 mx-2' : 'py-[32px] mx-[143px] px-[160px]'}`}>
              <PackageSelect form={form} isEnglish={isEnglish} selectedPackage={selectedPackage} />
              <DatePicker form={form} isEnglish={isEnglish} />
              <PersonalInfoFields form={form} isEnglish={isEnglish} />
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-[#33C3F0] to-blue-500 hover:from-[#33C3F0]/90 hover:to-blue-600 transition-all duration-300 font-tajawal" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 
                  (isEnglish ? "Processing..." : "جاري المعالجة...") : 
                  (<>
                    {isEnglish ? "Submit Booking Request" : "إرسال طلب الحجز"}
                    <Send className="ms-2 w-4 h-4" />
                  </>)
                }
              </Button>
            </div>
          </motion.div>
        </form>
      </Form>
      
      <SuccessDialog 
        open={showSuccess} 
        onOpenChange={setShowSuccess} 
        title={isEnglish ? "Package Booking Confirmed!" : "تم تأكيد حجز الباقة!"}
        description={isEnglish 
          ? "Your package booking has been submitted successfully. Check your email for confirmation details."
          : "تم تقديم حجز الباقة الخاص بك بنجاح. تحقق من بريدك الإلكتروني للحصول على تفاصيل التأكيد."
        }
      />
    </>
  );
}
