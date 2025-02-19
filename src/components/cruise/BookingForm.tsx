
import { useContext } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { LanguageContext } from "../../App";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email(),
  phone: z.string().min(8, {
    message: "Phone number must be at least 8 digits.",
  }),
  numPersons: z.string(),
  cabinType: z.string(),
  travelDate: z.date(),
  notes: z.string().optional(),
});

export const BookingForm = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Contact Information",
      name: "Name",
      email: "Email",
      phone: "Phone Number",
      numPersons: "Number of Persons",
      cabinType: "Cabin Type",
      travelDate: "Travel Date",
      notes: "Additional Notes (Optional)",
      submit: "Submit Request",
      selectDate: "Select date",
      success: "Booking request submitted successfully!",
      error: "Error submitting booking request. Please try again."
    },
    ar: {
      title: "معلومات التواصل",
      name: "الإسم",
      email: "البريد الإلكتروني",
      phone: "رقم الجوال",
      numPersons: "عدد الأشخاص",
      cabinType: "نوع الكابينة",
      travelDate: "تاريخ السفر",
      notes: "ملاحظات إضافية (اختياري)",
      submit: "إرسال الطلب",
      selectDate: "اختر التاريخ",
      success: "تم إرسال طلب الحجز بنجاح!",
      error: "حدث خطأ في إرسال طلب الحجز. يرجى المحاولة مرة أخرى."
    }
  };

  const text = content[isEnglish ? 'en' : 'ar'];

  const form = useForm<z.infer<typeof formSchema>>({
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

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      console.log(values);
      toast.success(text.success);
      form.reset();
    } catch (error) {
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
            {/* Name and Email */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-tajawal">{text.name}</FormLabel>
                  <FormControl>
                    <Input className="font-tajawal" {...field} />
                  </FormControl>
                  <FormMessage className="font-tajawal" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-tajawal">{text.email}</FormLabel>
                  <FormControl>
                    <Input type="email" className="font-tajawal" dir="ltr" {...field} />
                  </FormControl>
                  <FormMessage className="font-tajawal" />
                </FormItem>
              )}
            />

            {/* Phone and Number of Persons */}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-tajawal">{text.phone}</FormLabel>
                  <FormControl>
                    <Input 
                      type="tel"
                      dir="ltr"
                      className="font-tajawal"
                      placeholder="+966 51 234 5678"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="font-tajawal" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="numPersons"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-tajawal">{text.numPersons}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="font-tajawal bg-white">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="font-tajawal bg-white">
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num.toString()}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-tajawal" />
                </FormItem>
              )}
            />

            {/* Cabin Type and Travel Date */}
            <FormField
              control={form.control}
              name="cabinType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-tajawal">{text.cabinType}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="font-tajawal bg-white">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="font-tajawal bg-white">
                      <SelectItem value="inside">
                        {isEnglish ? "Inside Cabin" : "كابينة داخلية"}
                      </SelectItem>
                      <SelectItem value="outside">
                        {isEnglish ? "Outside Cabin" : "كابينة خارجية"}
                      </SelectItem>
                      <SelectItem value="balcony">
                        {isEnglish ? "Balcony Cabin" : "كابينة مع شرفة"}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-tajawal" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="travelDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-tajawal">{text.travelDate}</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal bg-white",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>{text.selectDate}</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date < new Date() || date > new Date(2025, 12, 31)
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage className="font-tajawal" />
                </FormItem>
              )}
            />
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
