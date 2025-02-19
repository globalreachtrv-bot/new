
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { ar } from 'date-fns/locale';
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";

const formSchema = z.object({
  hotel: z.string({
    required_error: "Please select a hotel",
  }),
  date: z.date({
    required_error: "Please select a date",
  }),
  fullName: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  guests: z.string().min(1, {
    message: "Please enter number of guests",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits",
  }),
  email: z.string().email({ message: "Please enter a valid email" }).optional().or(z.literal("")),
});

const hotels = [
  "Marriott Royal Aurora Moscow",
  "Ritz-Carlton Moscow",
  "Four Seasons Hotel Moscow",
  "Lotte Hotel Moscow",
  "National Hotel Moscow",
  "Crowne Plaza Moscow",
  "Novotel Moscow Centre",
  "Holiday Inn Moscow"
];

const hotelsAr = [
  "فندق ماريوت رويال أورورا موسكو",
  "ريتز كارلتون موسكو",
  "فندق فور سيزونز موسكو",
  "فندق لوت موسكو",
  "فندق ناشيونال موسكو",
  "كراون بلازا موسكو",
  "نوفوتيل موسكو سنتر",
  "هوليداي إن موسكو"
];

export function MoscowHotelBookingForm() {
  const { isEnglish } = useContext(LanguageContext);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast.success(isEnglish ? "Booking request sent successfully!" : "تم إرسال طلب الحجز بنجاح!");
    form.reset();
  }

  const hotelList = isEnglish ? hotels : hotelsAr;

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
                  <SelectTrigger className="bg-white font-tajawal">
                    <SelectValue placeholder={isEnglish ? "Select Hotel" : "اختر الفندق"} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-white">
                  {hotelList.map((hotel) => (
                    <SelectItem key={hotel} value={hotel} className="font-tajawal">
                      {hotel}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Booking Date" : "تاريخ الحجز"}
                </FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full pl-3 text-right font-tajawal bg-white",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP", { locale: isEnglish ? undefined : ar })
                        ) : (
                          <span>{isEnglish ? "Select date" : "اختر التاريخ"}</span>
                        )}
                        <CalendarIcon className="mr-auto h-4 w-4" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage className="font-tajawal" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Full Name" : "الاسم الكامل"}
                </FormLabel>
                <FormControl>
                  <Input 
                    placeholder={isEnglish ? "Full Name" : "الاسم الكامل"} 
                    className="font-tajawal bg-white" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-tajawal" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Number of Guests" : "عدد الضيوف"}
                </FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    min="1" 
                    placeholder={isEnglish ? "Number of Guests" : "عدد الضيوف"} 
                    className="font-tajawal bg-white" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-tajawal" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">
                  {isEnglish ? "Phone Number" : "رقم الجوال"}
                </FormLabel>
                <FormControl>
                  <Input 
                    type="tel" 
                    placeholder={isEnglish ? "Phone Number" : "رقم الجوال"} 
                    className="font-tajawal bg-white" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="font-tajawal" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">
                {isEnglish ? "Email (Optional)" : "البريد الإلكتروني (اختياري)"}
              </FormLabel>
              <FormControl>
                <Input 
                  type="email" 
                  placeholder={isEnglish ? "Email" : "البريد الإلكتروني"} 
                  className="font-tajawal bg-white" 
                  {...field} 
                />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-tajawal text-lg py-6"
        >
          {isEnglish ? "Send Booking Request" : "إرسال طلب الحجز"}
        </Button>
      </form>
    </Form>
  );
}
