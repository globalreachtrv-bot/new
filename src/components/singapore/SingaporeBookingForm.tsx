
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Form } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { FormValues, formSchema, packages, packagesAr } from "./booking-form/types";
import { SingaporePackagePicker } from "./booking-form/SingaporePackagePicker";
import { SingaporeDatePicker } from "./booking-form/SingaporeDatePicker";
import { SingaporePersonalInfoFields } from "./booking-form/SingaporePersonalInfoFields";
import { SingaporeSubmitButton } from "./booking-form/SingaporeSubmitButton";

interface Package {
  title: string;
  description: string;
  price: string;
  image: string;
}

interface SingaporeBookingFormProps {
  selectedPackage: Package | null;
}

export const SingaporeBookingForm = ({ selectedPackage }: SingaporeBookingFormProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      packageType: "",
      price: "",
      guests: "2",
    },
  });

  // Update form when selectedPackage changes
  useEffect(() => {
    if (selectedPackage) {
      // Get the package name without "From" or "من" prefix and without the price
      const packageName = selectedPackage.title;
      form.setValue("packageType", packageName);
      
      // Get price without "From" or "من" prefix
      const priceString = selectedPackage.price;
      const priceValue = priceString.replace(isEnglish ? "From " : "من ", "").replace(" ﷼", "");
      form.setValue("price", priceValue);
    }
  }, [selectedPackage, form, isEnglish]);

  const onSubmit = async (data: FormValues) => {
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <SingaporePackagePicker 
          form={form} 
          packages={isEnglish ? packages : packagesAr} 
          isEnglish={isEnglish} 
        />
        
        <SingaporeDatePicker 
          form={form} 
          isEnglish={isEnglish} 
        />
        
        <SingaporePersonalInfoFields 
          form={form} 
          isEnglish={isEnglish} 
        />
        
        <SingaporeSubmitButton 
          isEnglish={isEnglish} 
          isLoading={isSubmitting} 
        />
      </form>
    </Form>
  );
};
