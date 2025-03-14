
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { FormValues, formSchema } from "./booking-form/types";
import { PackageSelect } from "./booking-form/PackageSelect";
import { z } from "zod";
import { CalendarDays, User, Users, Mail, Phone } from "lucide-react";
import { useState } from "react";

interface BookingSectionProps {
  isEnglish: boolean;
}

export const BookingSection = ({ isEnglish }: BookingSectionProps) => {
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
    <motion.div 
      className="booking-form-section max-w-4xl mx-auto bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-2xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-4">
          {isEnglish ? "Book Your Thailand Adventure" : "احجز مغامرتك في تايلاند"}
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-[#33C3F0] mx-auto rounded-full"></div>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <PackageSelect 
                form={form} 
                isEnglish={isEnglish}
              />
              
              <div className="relative">
                <label className="block text-white mb-2 font-medium">
                  {isEnglish ? "Travel Date" : "تاريخ السفر"}
                </label>
                <div className="relative">
                  <input
                    type="date"
                    {...form.register("travelDate")}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">
                    <CalendarDays className="w-5 h-5" />
                  </div>
                </div>
                {form.formState.errors.travelDate && (
                  <p className="text-red-400 text-sm mt-1">
                    {form.formState.errors.travelDate.message}
                  </p>
                )}
              </div>
              
              <div className="relative">
                <label className="block text-white mb-2 font-medium">
                  {isEnglish ? "Number of Guests" : "عدد الضيوف"}
                </label>
                <div className="relative">
                  <select
                    {...form.register("guests")}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white appearance-none focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num.toString()} className="text-gray-900">
                        {num}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="relative">
                <label className="block text-white mb-2 font-medium">
                  {isEnglish ? "Full Name" : "الاسم الكامل"}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    {...form.register("fullName")}
                    placeholder={isEnglish ? "Your name" : "اسمك الكامل"}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">
                    <User className="w-5 h-5" />
                  </div>
                </div>
                {form.formState.errors.fullName && (
                  <p className="text-red-400 text-sm mt-1">
                    {form.formState.errors.fullName.message}
                  </p>
                )}
              </div>
              
              <div className="relative">
                <label className="block text-white mb-2 font-medium">
                  {isEnglish ? "Email Address" : "البريد الإلكتروني"}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    {...form.register("email")}
                    placeholder={isEnglish ? "Your email" : "بريدك الإلكتروني"}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">
                    <Mail className="w-5 h-5" />
                  </div>
                </div>
                {form.formState.errors.email && (
                  <p className="text-red-400 text-sm mt-1">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <div className="relative">
                <label className="block text-white mb-2 font-medium">
                  {isEnglish ? "Phone Number" : "رقم الهاتف"}
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    {...form.register("phone")}
                    placeholder={isEnglish ? "Your phone number" : "رقم هاتفك"}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">
                    <Phone className="w-5 h-5" />
                  </div>
                </div>
                {form.formState.errors.phone && (
                  <p className="text-red-400 text-sm mt-1">
                    {form.formState.errors.phone.message}
                  </p>
                )}
              </div>
            </div>
          </div>
          
          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-green-500 to-[#33C3F0] hover:from-green-600 hover:to-[#29A8D2] text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 flex items-center justify-center mt-8"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isSubmitting ? (
              <div className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            ) : null}
            {isEnglish 
              ? (isSubmitting ? "Submitting..." : "Book Now") 
              : (isSubmitting ? "جاري الإرسال..." : "احجز الآن")}
          </motion.button>
        </form>
      </Form>
    </motion.div>
  );
};
