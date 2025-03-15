
import { useState, useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { toast } from "sonner";
import { FormValues, formSchema } from "./form/types";
import { DatePicker } from "./form/DatePicker";
import { PersonalInfoFields } from "./form/PersonalInfoFields";
import { SubmitButton } from "./form/SubmitButton";

interface BookingFormProps {
  formLabels: any;
  onSubmit: (formData: any) => void;
}

export const BookingForm = ({ formLabels, onSubmit }: BookingFormProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      people: "",
      date: undefined,
      mobile: "",
      email: ""
    }
  });

  const handleSubmit = async (values: FormValues) => {
    try {
      setIsSubmitting(true);
      
      // Convert form data format to match the expected format by parent component
      const formattedData = {
        name: values.name,
        people: values.people,
        date: values.date ? values.date.toISOString().split('T')[0] : "",
        mobile: values.mobile,
        email: values.email || ""
      };
      
      // Call the onSubmit from parent component
      onSubmit(formattedData);
      
      // Show success toast
      toast.success(isEnglish ? "Booking submitted successfully!" : "تم تقديم الحجز بنجاح!");
      
      // Reset the form
      form.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(isEnglish ? "Error submitting booking. Please try again." : "حدث خطأ في تقديم الحجز. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <DatePicker form={form} isEnglish={isEnglish} />
        <SubmitButton isEnglish={isEnglish} isLoading={isSubmitting} />
      </form>
    </Form>
  );
};
