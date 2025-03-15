import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { Form } from "@/components/ui/form";
import { toast } from "sonner";
import { FormValues, formSchema } from "./types";
import { IslandPackagePicker } from "./IslandPackagePicker";
import { DatePicker } from "./DatePicker";
import { PersonalInfoFields } from "./PersonalInfoFields";
import { SubmitButton } from "./SubmitButton";

interface IndonesiaBookingFormProps {
  selectedPackage?: { title: string; price: string } | null;
}

export function IndonesiaBookingForm({ selectedPackage }: IndonesiaBookingFormProps = {}) {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      packageType: "",
      price: "",
      date: new Date(),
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
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
      form.reset();
    } catch (error) {
      console.error("Error submitting booking:", error);
      toast.error(
        isEnglish
          ? "Error sending booking request. Please try again."
          : "خطأ في إرسال طلب الحجز. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <IslandPackagePicker form={form} isEnglish={isEnglish} />
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <SubmitButton isEnglish={isEnglish} isLoading={isSubmitting} />
      </form>
    </Form>
  );
}
