
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { useContext, useState } from "react";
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
  const [selectedHotelPrice, setSelectedHotelPrice] = useState<string>("");
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      price: "",
      hotel: "",
    },
  });

  const currentLang = isEnglish ? 'en' : 'ar';
  const hotels = cairoHotelsContent[currentLang].hotels;

  // استخراج السعر من وصف الفندق
  const getPrice = (description: string) => {
    const priceMatch = description.match(/Price: (\d+,?\d*) SAR|السعر: (\d+,?\d*) ريال/);
    console.log('Price Match:', priceMatch); // سجل نتيجة البحث عن السعر
    return priceMatch ? (priceMatch[1] || priceMatch[2]) : "";
  };

  const handleHotelChange = (hotelTitle: string) => {
    console.log('Selected Hotel Title:', hotelTitle); // سجل عنوان الفندق المختار
    const selectedHotel = hotels.find(hotel => hotel.title === hotelTitle);
    console.log('Found Hotel:', selectedHotel); // سجل الفندق الذي تم العثور عليه
    
    if (selectedHotel) {
      const price = getPrice(selectedHotel.description);
      console.log('Extracted Price:', price); // سجل السعر المستخرج
      setSelectedHotelPrice(price);
      form.setValue("hotel", hotelTitle);
      form.setValue("price", price);
    }
  };

  function onSubmit(values: FormValues) {
    console.log(values);
    toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
    form.reset();
    setSelectedHotelPrice("");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
        <div className="flex flex-col space-y-4">
          <FormField
            control={form.control}
            name="hotel"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Select Hotel" : "اختر الفندق"}
                </FormLabel>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Select onValueChange={handleHotelChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-white">
                          <SelectValue 
                            placeholder={isEnglish ? "Select a hotel" : "اختر فندقاً"} 
                            className="font-tajawal"
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-white font-tajawal">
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
                  </div>
                  {selectedHotelPrice && (
                    <div className="bg-primary text-white px-4 py-2 rounded-lg shadow-md whitespace-nowrap">
                      <span className="font-tajawal font-bold text-sm">
                        {selectedHotelPrice} {isEnglish ? "SAR" : "ريال"}
                      </span>
                    </div>
                  )}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <DatePicker form={form} isEnglish={isEnglish} />
        <PersonalInfoFields form={form} isEnglish={isEnglish} />
        <SubmitButton isEnglish={isEnglish} />
      </form>
    </Form>
  );
}
