
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./booking-form/types";
import { HotelSelect } from "./booking-form/HotelSelect";
import { DatePicker } from "../../components/london/booking-form/DatePicker";
import { PersonalInfoFields } from "../../components/london/booking-form/PersonalInfoFields";
import { SubmitButton } from "../../components/london/booking-form/SubmitButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export function MoscowHotelBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  const [files, setFiles] = useState<File[]>([]);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: "",
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      console.log("Submitting booking:", values);
      
      const formData = new FormData();
      formData.append('bookingData', JSON.stringify({ ...values, formType: 'Moscow Hotel Booking' }));
      
      // Append files if any
      files.forEach((file, index) => {
        formData.append(`file${index}`, file);
      });

      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: formData,
      });

      if (error) throw error;

      toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
      form.reset();
      setFiles([]);
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast.error(isEnglish ? "Error sending booking request. Please try again." : "خطأ في إرسال طلب الحجز. يرجى المحاولة مرة أخرى.");
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
        <HotelSelect form={form} isEnglish={isEnglish} />
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        
        <div className="space-y-2">
          <Label htmlFor="documents">
            {isEnglish ? "Upload Documents (Optional)" : "تحميل المستندات (اختياري)"}
          </Label>
          <div className="flex justify-center">
            <div className="mt-2 rounded-lg border border-dashed border-gray-300 px-6 py-8">
              <div className="text-center">
                <Upload className="mx-auto h-8 w-8 text-gray-400" />
                <div className="mt-4">
                  <label
                    htmlFor="documents"
                    className="relative cursor-pointer rounded-md bg-white font-semibold text-primary hover:text-primary/80"
                  >
                    <span>{isEnglish ? "Click to upload files" : "انقر لتحميل الملفات"}</span>
                    <Input
                      id="documents"
                      name="documents"
                      type="file"
                      className="sr-only"
                      onChange={handleFileChange}
                      multiple
                      accept="image/*,.pdf"
                    />
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {isEnglish ? "PDF or images up to 10MB" : "PDF أو صور حتى 10 ميجابايت"}
                </p>
                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <p key={index} className="text-sm text-gray-600">
                        {file.name}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <SubmitButton isEnglish={isEnglish} />
      </form>
    </Form>
  );
}
