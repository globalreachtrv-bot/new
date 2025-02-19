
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
    required_error: "يرجى اختيار الفندق",
  }),
  date: z.date({
    required_error: "يرجى اختيار تاريخ الحجز",
  }),
  fullName: z.string().min(2, {
    message: "يجب أن يتكون الاسم من حرفين على الأقل",
  }),
  guests: z.string().min(1, {
    message: "يرجى إدخال عدد الضيوف",
  }),
  phone: z.string().min(10, {
    message: "يجب أن يتكون رقم الهاتف من 10 أرقام على الأقل",
  }),
  email: z.string().email({ message: "يرجى إدخال بريد إلكتروني صحيح" }).optional().or(z.literal("")),
});

const hotels = [
  "فندق كونراد القاهرة - سوفيتيل القاهرة داون تاون النيل",
  "سوفيتيل الجزيرة",
  "فندق ماريوت القاهرة عمر الخيام",
  "فندق فيرمونت النيل",
];

export function HotelBookingForm() {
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

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/95 p-6 rounded-xl shadow-lg">
        <FormField
          control={form.control}
          name="hotel"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">اختر الفندق</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-white font-tajawal">
                    <SelectValue placeholder="اختر الفندق" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-white">
                  {hotels.map((hotel) => (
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
                <FormLabel className="font-tajawal">تاريخ الحجز</FormLabel>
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
                          format(field.value, "PPP", { locale: ar })
                        ) : (
                          <span>اختر التاريخ</span>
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
                <FormLabel className="font-tajawal">الاسم الكامل</FormLabel>
                <FormControl>
                  <Input placeholder="الاسم الكامل" className="font-tajawal bg-white" {...field} />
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
                <FormLabel className="font-tajawal">عدد الضيوف</FormLabel>
                <FormControl>
                  <Input type="number" min="1" placeholder="عدد الضيوف" className="font-tajawal bg-white" {...field} />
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
                <FormLabel className="font-tajawal">رقم الجوال</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="رقم الجوال" className="font-tajawal bg-white" {...field} />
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
              <FormLabel className="font-tajawal">البريد الإلكتروني (اختياري)</FormLabel>
              <FormControl>
                <Input type="email" placeholder="البريد الإلكتروني" className="font-tajawal bg-white" {...field} />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-tajawal text-lg py-6"
        >
          إرسال طلب الحجز
        </Button>
      </form>
    </Form>
  );
}
