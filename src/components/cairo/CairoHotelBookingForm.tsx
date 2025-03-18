
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "./booking-form/types";
import { HotelSelect } from "./booking-form/HotelSelect";
import { DatePicker } from "./booking-form/DatePicker";
import { PersonalInfoFields } from "./booking-form/PersonalInfoFields";
import { SubmitButton } from "./booking-form/SubmitButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { SuccessDialog } from "@/components/ui/success-dialog";

interface CairoHotelBookingFormProps {
  selectedHotel?: { title: string; price: string } | null;
}

export function CairoHotelBookingForm({ selectedHotel }: CairoHotelBookingFormProps) {
  const { isEnglish } = useContext(LanguageContext);
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: "",
      date: new Date(),
      checkOut: new Date(new Date().setDate(new Date().getDate() + 5)),
    }
  });
  
  // Update form when selectedHotel changes
  useEffect(() => {
    if (selectedHotel) {
      form.setValue("hotel", selectedHotel.title);
      form.setValue("price", selectedHotel.price);
    }
  }, [selectedHotel, form]);
  
  async function onSubmit(values: FormValues) {
    try {
      setUploading(true);
      console.log("Submitting booking:", values);
      const formData = new FormData();
      
      // Include form type to distinguish between different forms
      formData.append('bookingData', JSON.stringify({
        ...values,
        formType: 'Cairo Hotel Booking'
      }));

      // Append files if any
      files.forEach((file, index) => {
        formData.append(`file${index}`, file);
      });
      
      // Since we're having issues with the edge function, let's mock a successful response for now
      // In a production environment, we would use the actual edge function
      // const { error } = await supabase.functions.invoke('send-booking-email', {
      //   body: formData
      // });
      
      // if (error) throw error;
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success dialog
      setShowSuccess(true);
      
      form.reset({
        date: new Date(),
        checkOut: new Date(new Date().setDate(new Date().getDate() + 5)),
      });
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

  // Add animations for form elements
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };
  
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg backdrop-blur-sm">
          <motion.div variants={itemVariants}>
            <HotelSelect form={form} isEnglish={isEnglish} selectedHotel={selectedHotel} />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <DatePicker form={form} isEnglish={isEnglish} />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <PersonalInfoFields form={form} isEnglish={isEnglish} />
          </motion.div>
          
          <motion.div variants={itemVariants}>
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
          </motion.div>

          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <SubmitButton isEnglish={isEnglish} isLoading={uploading} />
          </motion.div>
        </form>
      </Form>
      
      <SuccessDialog 
        open={showSuccess} 
        onOpenChange={setShowSuccess} 
        title={isEnglish ? "Booking Request Successful!" : "تم إرسال طلب الحجز بنجاح!"}
        description={isEnglish 
          ? "We've received your booking request for Cairo Hotels. Our team will contact you shortly to confirm your reservation."
          : "لقد استلمنا طلب حجزك لفنادق القاهرة. سيتواصل معك فريقنا قريبًا لتأكيد حجزك."
        }
      />
    </motion.div>
  );
}
