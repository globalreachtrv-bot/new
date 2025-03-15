
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { FormValues, formSchema } from "./types";
import { useState, useEffect } from "react";
import { FormFields } from "./FormFields";
import { SubmitButton } from "./SubmitButton";

interface FormContainerProps {
  isEnglish: boolean;
  onSubmit: (formData: any) => void;
  formLabels: {
    name: string;
    people: string;
    date: string;
    mobile: string;
    email: string;
    submit: string;
  };
  selectedHotel?: any;
}

export const FormContainer = ({ isEnglish, onSubmit, formLabels, selectedHotel }: FormContainerProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      packageType: "",
      fullName: "",
      email: "",
      phone: "",
      guests: "2",
      travelDate: undefined,
    }
  });

  // Update form when selectedHotel changes
  useEffect(() => {
    if (selectedHotel) {
      form.setValue("packageType", selectedHotel.title);
      form.setValue("price", selectedHotel.price);
    }
  }, [selectedHotel, form]);

  const handleSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      console.log("Form submitted:", data);
      
      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: isEnglish ? "Booking Submitted" : "تم إرسال الحجز",
        description: isEnglish 
          ? "We'll contact you shortly to confirm your booking." 
          : "سنتصل بك قريبًا لتأكيد حجزك.",
      });
      
      form.reset();
      onSubmit(data);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: isEnglish ? "Submission Error" : "خطأ في الإرسال",
        description: isEnglish 
          ? "There was a problem submitting your booking. Please try again." 
          : "حدثت مشكلة أثناء إرسال حجزك. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormFields 
          form={form} 
          isEnglish={isEnglish} 
          formLabels={formLabels}
          selectedHotel={selectedHotel}
        />
        
        <SubmitButton 
          isSubmitting={isSubmitting} 
          isEnglish={isEnglish} 
          submitLabel={formLabels.submit} 
        />
      </form>
    </Form>
  );
};
