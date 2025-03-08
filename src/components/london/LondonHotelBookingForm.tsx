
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
    alert(isEnglish ? "Booking submitted successfully!" : "تم إرسال الحجز بنجاح!");
  }

  return (
    <div id="booking-form" className="bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-lg">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <HotelSelect form={form} isEnglish={isEnglish} selectedHotel={hotelData} />
          <DatePicker form={form} isEnglish={isEnglish} />
          <PersonalInfoFields form={form} isEnglish={isEnglish} />
          <SubmitButton isEnglish={isEnglish} />
        </form>
      </Form>
    </div>
  );
};
