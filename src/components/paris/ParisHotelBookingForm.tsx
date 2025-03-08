
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./booking-form/types";
import { HotelSelect } from "./booking-form/HotelSelect";
import { DatePicker } from "./booking-form/DatePicker";
import { PersonalInfoFields } from "../../components/london/booking-form/PersonalInfoFields";
import { SubmitButton } from "./booking-form/SubmitButton";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";

interface ParisHotelBookingFormProps {
  selectedHotel?: { title: string; price: string } | null;
}

export function ParisHotelBookingForm({ selectedHotel }: ParisHotelBookingFormProps = {}) {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hotel: "",
      price: "",
      date: new Date(),
      checkOut: new Date(new Date().setDate(new Date().getDate() + 5)),
      fullName: "",
      email: "",
      phone: "",
      guests: "2",
    },
  });

  // Update form when selectedHotel changes
  useEffect(() => {
    if (selectedHotel) {
      form.setValue("hotel", selectedHotel.title);
      form.setValue("price", selectedHotel.price);
    }
  }, [selectedHotel, form]);

  async function onSubmit(values: FormValues) {
    try {
      setIsSubmitting(true);
      console.log("Submitting booking:", values);
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: { ...values, formType: 'Paris Hotel Booking' }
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
    <motion.div 
      id="booking-form"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={formVariants}
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg backdrop-blur-sm">
          <motion.div variants={itemVariants}>
            <HotelSelect form={form} isEnglish={isEnglish} selectedHotel={selectedHotel} />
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
            <SubmitButton isEnglish={isEnglish} isLoading={isSubmitting} />
          </motion.div>
        </form>
      </Form>
    </motion.div>
  );
}
