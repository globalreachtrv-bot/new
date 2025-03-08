
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./booking-form/types";
import { ResortSelect } from "./booking-form/ResortSelect";
import { DatePicker } from "../london/booking-form/DatePicker";
import { PersonalInfoFields } from "../london/booking-form/PersonalInfoFields";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface MauritiusBookingFormProps {
  selectedResort?: { title: string; price: string } | null;
}

export function MauritiusBookingForm({ selectedResort }: MauritiusBookingFormProps = {}) {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Set default checkout date to 7 days after arrival
  const defaultCheckoutDate = new Date();
  defaultCheckoutDate.setDate(defaultCheckoutDate.getDate() + 7);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: "",
      date: new Date(),
      checkOut: defaultCheckoutDate,
      fullName: "",
      guests: "2",
      phone: "",
      resort: "",
    },
  });

  // Update form when selectedResort changes
  useEffect(() => {
    if (selectedResort) {
      form.setValue("resort", selectedResort.title);
      form.setValue("price", selectedResort.price);
    }
  }, [selectedResort, form]);

  // Update checkout date when arrival date changes
  useEffect(() => {
    const arrivalDate = form.watch("date");
    if (arrivalDate) {
      const newCheckoutDate = new Date(arrivalDate);
      newCheckoutDate.setDate(newCheckoutDate.getDate() + 7);
      form.setValue("checkOut", newCheckoutDate);
    }
  }, [form.watch("date")]);

  async function onSubmit(values: FormValues) {
    try {
      setIsSubmitting(true);
      console.log("Submitting booking:", values);
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: { ...values, formType: 'Mauritius Resort Booking' }
      });

      if (error) throw error;

      toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
      form.reset({
        date: new Date(),
        checkOut: defaultCheckoutDate,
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
    <motion.div
      id="booking-form"
      initial="hidden"
      animate="visible"
      variants={formVariants}
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg backdrop-blur-sm">
          <motion.div variants={itemVariants}>
            <ResortSelect form={form} isEnglish={isEnglish} selectedResort={selectedResort} />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <DatePicker 
              form={form} 
              isEnglish={isEnglish}
              days={7}
              checkoutLabel={isEnglish ? "Check-out Date (7 Days Per Offer)" : "تاريخ المغادرة في ٧ أيام حسب العرض"}
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <PersonalInfoFields form={form} isEnglish={isEnglish} />
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-tajawal text-lg py-6"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {isEnglish ? "Submitting..." : "جار الإرسال..."}
                </>
              ) : (
                isEnglish ? "Send Request" : "إرسال الطلب"
              )}
            </Button>
          </motion.div>
        </form>
      </Form>
    </motion.div>
  );
}
