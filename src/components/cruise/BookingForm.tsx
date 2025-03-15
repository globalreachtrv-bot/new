
import { useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { LanguageContext } from "../../context/LanguageContext";
import { toast } from "sonner";
import { PersonalInfoFields } from "./booking-form/PersonalInfoFields";
import { TripDetailsFields } from "./booking-form/TripDetailsFields";
import { formSchema, type FormValues } from "./booking-form/schema";
import { bookingFormContent } from "./booking-form/translations";
import { supabase } from "@/integrations/supabase/client";

export const BookingForm = () => {
  const { isEnglish } = useContext(LanguageContext);
  const text = bookingFormContent[isEnglish ? 'en' : 'ar'];

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      numPersons: "1",
      cabinType: "inside",
      notes: "",
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      console.log("Submitting booking:", values);
      
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: { ...values, formType: 'Cruise Booking' }
      });

      if (error) throw error;

      toast.success(text.success);
      form.reset();
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast.error(text.error);
    }
  }

  return (
    <div className="bg-white/95 rounded-xl p-8 shadow-xl mb-8">
      <h2 className="text-2xl font-tajawal font-bold text-primary mb-6 text-center">
        {text.title}
      </h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PersonalInfoFields form={form} text={text} isEnglish={isEnglish} />
            <TripDetailsFields form={form} text={text} isEnglish={isEnglish} />
          </div>

          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">{text.notes}</FormLabel>
                <FormControl>
                  <Textarea className="font-tajawal" {...field} />
                </FormControl>
                <FormMessage className="font-tajawal" />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full bg-[#9C1A2C] hover:bg-[#7B1522] text-white font-tajawal text-lg py-6"
          >
            {text.submit}
          </Button>
        </form>
      </Form>
    </div>
  );
};
