
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./package-booking-form/types";
import { PackageSelect } from "./package-booking-form/PackageSelect";
import { DatePicker } from "./package-booking-form/DatePicker";
import { PersonalInfoFields } from "../cairo/booking-form/PersonalInfoFields";
import { SubmitButton } from "../hotels/package-booking-form/SubmitButton";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { SuccessDialog } from "@/components/ui/success-dialog";
import { mockSendEmail } from "@/utils/mockEmailService";

interface HotelPackageBookingFormProps {
  selectedPackage?: { title: string; price: string } | null;
}

export function HotelPackageBookingForm({ selectedPackage }: HotelPackageBookingFormProps) {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hotel: "",
      price: "",
      date: new Date(),
      checkOut: new Date(new Date().setDate(new Date().getDate() + 5)),
      fullName: "",
      guests: "2",
      phone: "",
      email: "",
    }
  });

  // Update form when selectedPackage changes
  useEffect(() => {
    if (selectedPackage) {
      form.setValue("hotel", selectedPackage.title);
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
        formType: 'Hotel Package Booking'
      });
      
      // Show success dialog
      setShowSuccess(true);
      form.reset({
        date: new Date(),
        checkOut: new Date(new Date().setDate(new Date().getDate() + 5)),
      });
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast.error(isEnglish ? "Error sending booking request. Please try again." : "خطأ في إرسال طلب الحجز. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  }
  
  // Animation variants
  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };
  
  return (
    <>
      <motion.div 
        id="booking-form"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={formVariants}
        className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6"
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <motion.div variants={itemVariants}>
              <PackageSelect form={form} isEnglish={isEnglish} selectedPackage={selectedPackage} />
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <DatePicker form={form} isEnglish={isEnglish} />
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <PersonalInfoFields form={form} isEnglish={isEnglish} />
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <SubmitButton isEnglish={isEnglish} />
            </motion.div>
          </form>
        </Form>
      </motion.div>
      
      <SuccessDialog 
        open={showSuccess} 
        onOpenChange={setShowSuccess} 
        title={isEnglish ? "Hotel Package Booked!" : "تم حجز باقة الفندق!"}
        description={isEnglish 
          ? "Your hotel package has been booked successfully. Check your email for confirmation details."
          : "تم حجز باقة الفندق بنجاح. تحقق من بريدك الإلكتروني للحصول على تفاصيل التأكيد."
        }
      />
    </>
  );
}
