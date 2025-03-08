
import { useContext } from "react";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { LanguageContext } from "../../App";
import { DatePicker } from "./booking-form/DatePicker";
import { HotelSelect } from "./booking-form/HotelSelect";
import { PersonalInfoFields } from "./booking-form/PersonalInfoFields";
import { SubmitButton } from "./booking-form/SubmitButton";
import { FormValues } from "./booking-form/types";

export const LondonHotelBookingForm = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  const formSchema = z.object({
    hotel: z.string().min(1, {
      message: isEnglish ? "Please select a hotel" : "يرجى اختيار فندق"
    }),
    price: z.string().optional(),
    checkIn: z.date({
      required_error: isEnglish ? "Check-in date is required" : "تاريخ الوصول مطلوب"
    }),
    checkOut: z.date({
      required_error: isEnglish ? "Check-out date is required" : "تاريخ المغادرة مطلوب"
    }),
    name: z.string().min(3, {
      message: isEnglish ? "Name must be at least 3 characters" : "يجب أن يكون الاسم 3 أحرف على الأقل"
    }),
    email: z.string().email({
      message: isEnglish ? "Please enter a valid email" : "يرجى إدخال بريد إلكتروني صحيح"
    }),
    phone: z.string().min(10, {
      message: isEnglish ? "Phone number must be at least 10 digits" : "يجب أن يكون رقم الهاتف 10 أرقام على الأقل"
    }),
    adults: z.string().min(1, {
      message: isEnglish ? "Please select number of adults" : "يرجى تحديد عدد البالغين"
    }),
    children: z.string().optional(),
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hotel: "",
      price: "",
      checkIn: new Date(),
      checkOut: new Date(new Date().setDate(new Date().getDate() + 7)),
      name: "",
      email: "",
      phone: "",
      adults: "2",
      children: "0",
    },
  });

  function onSubmit(values: FormValues) {
    console.log(values);
    // Here you would typically submit the form to your backend
    alert(isEnglish ? "Booking submitted successfully!" : "تم إرسال الحجز بنجاح!");
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-lg">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <HotelSelect form={form} isEnglish={isEnglish} />
          <DatePicker form={form} isEnglish={isEnglish} />
          <PersonalInfoFields form={form} isEnglish={isEnglish} />
          <SubmitButton isEnglish={isEnglish} />
        </form>
      </Form>
    </div>
  );
};
