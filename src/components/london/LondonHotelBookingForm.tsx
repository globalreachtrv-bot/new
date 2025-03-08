
import React, { useContext, useState, useEffect } from "react";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { LanguageContext } from "../../App";
import { DatePicker } from "./booking-form/DatePicker";
import { HotelSelect } from "./booking-form/HotelSelect";
import { PersonalInfoFields } from "./booking-form/PersonalInfoFields";
import { SubmitButton } from "./booking-form/SubmitButton";
import { FormValues, formSchema } from "./booking-form/types";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface LondonHotelBookingFormProps {
  selectedHotel?: { title: string; price: string };
}

export const LondonHotelBookingForm = ({ selectedHotel }: LondonHotelBookingFormProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [hotelData, setHotelData] = useState(selectedHotel);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hotel: selectedHotel?.title || "",
      price: selectedHotel?.price || "",
      checkIn: new Date(),
      checkOut: new Date(new Date().setDate(new Date().getDate() + 7)),
      name: "",
      email: "",
      phone: "",
      adults: "2",
      children: "0",
    },
  });

  // Update form when selected hotel changes
  useEffect(() => {
    if (selectedHotel) {
      form.setValue("hotel", selectedHotel.title);
      form.setValue("price", selectedHotel.price);
      setHotelData(selectedHotel);
    }
  }, [selectedHotel, form]);

  function onSubmit(values: FormValues) {
    console.log(values);
    // Here you would typically submit the form to your backend
    toast.success(isEnglish ? "Booking submitted successfully!" : "تم إرسال الحجز بنجاح!");
    form.reset({
      ...form.getValues(),
      name: "",
      email: "",
      phone: "",
    });
  }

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
      className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={formVariants}
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <motion.div variants={itemVariants}>
            <HotelSelect form={form} isEnglish={isEnglish} selectedHotel={hotelData} />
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
  );
};
