
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { toast } from "sonner";
import { FormValues, formSchema } from "../../components/london/booking-form/types";
import { HotelSelect } from "../../components/london/booking-form/HotelSelect";
import { DatePicker } from "../../components/london/booking-form/DatePicker";
import { PersonalInfoFields } from "../../components/london/booking-form/PersonalInfoFields";
import { SubmitButton } from "../../components/london/booking-form/SubmitButton";

export function ParisHotelBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: "",
    },
  });

  function onSubmit(values: FormValues) {
    console.log(values);
    toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
        <HotelSelect form={form} isEnglish={isEnglish} />
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <SubmitButton isEnglish={isEnglish} />
      </form>
    </Form>
  );
}
