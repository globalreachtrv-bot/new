import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Form } from "@/components/ui/form";
import { toast } from "sonner";
import { PackageItem } from "@/data/packages2Content";
import { DatePicker } from "./booking-form/DatePicker";
import { PackagePicker } from "./booking-form/PackagePicker";
import { PersonalInfoFields } from "./booking-form/PersonalInfoFields";
import { SubmitButton } from "./booking-form/SubmitButton";
import { formSchema } from "./booking-form/types";

interface Packages2BookingFormProps {
  selectedPackage: PackageItem | null;
}

export const Packages2BookingForm = ({ selectedPackage }: Packages2BookingFormProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      packageType: "",
      fullName: "",
      email: "",
      phone: "",
      travelDate: undefined,
      guests: "1",
      notes: ""
    }
  });

  useEffect(() => {
    if (selectedPackage) {
      form.setValue("packageType", selectedPackage.title);
    }
  }, [selectedPackage, form]);

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      console.log("Form submitted:", data);
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success(isEnglish ? "Booking submitted successfully!" : "تم تقديم الحجز بنجاح!");
      form.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(isEnglish ? "Error submitting booking. Please try again." : "حدث خطأ في تقديم الحجز. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white/95 rounded-xl p-8 shadow-xl">
      <h2 className="text-2xl font-tajawal font-bold text-primary mb-6 text-center">
        {isEnglish ? "Book Your Package" : "احجز باقتك"}
      </h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <PackagePicker form={form} isEnglish={isEnglish} />
          <DatePicker form={form} isEnglish={isEnglish} />
          <PersonalInfoFields form={form} isEnglish={isEnglish} />
          <SubmitButton isEnglish={isEnglish} isLoading={isSubmitting} />
        </form>
      </Form>
    </div>
  );
};
