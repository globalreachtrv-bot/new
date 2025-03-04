
import { Card } from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./booking-form/types";
import { PackageSelect } from "./booking-form/PackageSelect";
import { DatePicker } from "../cairo/booking-form/DatePicker";
import { PersonalInfoFields } from "../cairo/booking-form/PersonalInfoFields";
import { SubmitButton } from "../cairo/booking-form/SubmitButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface BookingSectionProps {
  isEnglish: boolean;
}

export const BookingSection = ({ isEnglish }: BookingSectionProps) => {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: ""
    }
  });
  
  async function handleSubmit(values: FormValues) {
    try {
      setUploading(true);
      console.log("Submitting booking:", values);
      const formData = new FormData();
      formData.append('bookingData', JSON.stringify({
        ...values,
        formType: 'Malaysia Package Booking'
      }));

      // Append files if any
      files.forEach((file, index) => {
        formData.append(`file${index}`, file);
      });
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: formData
      });
      
      if (error) throw error;
      
      toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
      form.reset();
      setFiles([]);
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast.error(isEnglish ? "Error sending booking request. Please try again." : "خطأ في إرسال طلب الحجز. يرجى المحاولة مرة أخرى.");
    } finally {
      setUploading(false);
    }
  }
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };
  
  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 font-tajawal text-white">
        {isEnglish ? "Book Your Malaysia Trip" : "احجز رحلتك إلى ماليزيا"}
      </h2>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
          <PackageSelect form={form} isEnglish={isEnglish} />
          <DatePicker form={form} isEnglish={isEnglish} />
          <PersonalInfoFields form={form} isEnglish={isEnglish} />
          
          <div className="space-y-2">
            <Label htmlFor="files" className="font-tajawal">
              {isEnglish ? "Upload Documents (Optional)" : "تحميل المستندات (اختياري)"}
            </Label>
            <div className="flex items-center gap-2">
              <Label 
                htmlFor="files" 
                className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-md cursor-pointer hover:bg-primary/20 transition-colors"
              >
                <Upload className="w-4 h-4" />
                {isEnglish ? "Select Files" : "اختر الملفات"}
              </Label>
              <Input 
                id="files" 
                type="file" 
                multiple 
                onChange={handleFileChange} 
                className="hidden" 
              />
              <span className="text-sm text-gray-500 font-tajawal">
                {files.length > 0 
                  ? isEnglish 
                    ? `${files.length} file(s) selected` 
                    : `تم اختيار ${files.length} ملف/ملفات`
                  : isEnglish 
                    ? "No files selected" 
                    : "لم يتم اختيار ملفات"
                }
              </span>
            </div>
            
            {files.length > 0 && (
              <div className="mt-2 space-y-1">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-100 p-2 rounded-md">
                    <span className="text-sm truncate max-w-[70%]">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      {isEnglish ? "Remove" : "حذف"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button 
            type="submit" 
            className="w-full bg-[#ea384c] hover:bg-[#ea384c]/90 text-white rounded-md py-3 font-tajawal text-lg transition-colors flex items-center justify-center"
            disabled={uploading}
          >
            {uploading ? (
              <div className="flex items-center">
                <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                {isEnglish ? "Processing..." : "جارِ المعالجة..."}
              </div>
            ) : (
              isEnglish ? "Send Booking Request" : "إرسال طلب الحجز"
            )}
          </button>
        </form>
      </Form>
    </div>
  );
};
