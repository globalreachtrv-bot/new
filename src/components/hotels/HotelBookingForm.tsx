
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";
import { FormValues, formSchema } from "../../components/london/booking-form/types";
import { DatePicker } from "../../components/london/booking-form/DatePicker";
import { PersonalInfoFields } from "../../components/london/booking-form/PersonalInfoFields";
import { SubmitButton } from "../../components/london/booking-form/SubmitButton";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cairoHotelsContent } from "@/data/cairoHotelsContent";

export function HotelBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: "",
    },
  });

  const currentLang = isEnglish ? 'en' : 'ar';
  const hotels = cairoHotelsContent[currentLang].hotels;

  function onSubmit(values: FormValues) {
    console.log(values);
    toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
        <FormField
          control={form.control}
          name="hotel"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">
                {isEnglish ? "Select Hotel" : "اختر الفندق"}
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-white">
                    <SelectValue 
                      placeholder={isEnglish ? "Select a hotel" : "اختر فندقاً"} 
                      className="font-tajawal"
                    />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-white">
                  {hotels.map((hotel, index) => (
                    <SelectItem 
                      key={index} 
                      value={hotel.title}
                      className="font-tajawal"
                    >
                      {hotel.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <SubmitButton isEnglish={isEnglish} />
      </form>
    </Form>
  );
}
