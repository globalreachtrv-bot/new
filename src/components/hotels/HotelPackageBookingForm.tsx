
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./package-booking-form/types";
import { PackageSelect } from "./package-booking-form/PackageSelect";
import { DatePicker } from "./package-booking-form/DatePicker";
import { PersonalInfoFields } from "../london/booking-form/PersonalInfoFields";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

interface HotelPackageBookingFormProps {
  selectedPackage?: { title: string; price: string } | null;
}

export function HotelPackageBookingForm({ selectedPackage }: HotelPackageBookingFormProps = {}) {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hotel: selectedPackage?.title || "",
      price: selectedPackage?.price || "",
      days: 5,
      date: new Date(),
      checkOut: new Date(new Date().setDate(new Date().getDate() + 5)),
      fullName: "",
      email: "",
      phone: "",
      guests: "2",
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      setIsSubmitting(true);
      console.log("Submitting booking:", values);
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: { ...values, formType: 'Hotel Package Booking' }
      });

      if (error) throw error;

      toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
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
    <div id="booking-form">
      <Form {...form}>
        <motion.form 
          onSubmit={form.handleSubmit(onSubmit)} 
          className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg backdrop-blur-sm"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={formVariants}
        >
          <motion.div variants={itemVariants}>
            <PackageSelect form={form} isEnglish={isEnglish} selectedPackage={selectedPackage} />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <DatePicker form={form} isEnglish={isEnglish} />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <PersonalInfoFields form={form} isEnglish={isEnglish} />
          </motion.div>
          
          <motion.button 
            type="submit" 
            className="w-full bg-[#ea384c] hover:bg-[#ea384c]/90 text-white rounded-md py-3 font-tajawal text-lg transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            variants={itemVariants}
            disabled={isSubmitting}
          >
            {isEnglish 
              ? isSubmitting ? "Sending..." : "Send Request" 
              : isSubmitting ? "جاري الإرسال..." : "إرسال الطلب"
            }
          </motion.button>
        </motion.form>
      </Form>
    </div>
  );
}
