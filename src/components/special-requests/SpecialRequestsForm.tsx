
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  checkIn: z.string(),
  checkOut: z.string(),
  guests: z.string(),
  notes: z.string(),
});

export const SpecialRequestsForm = () => {
  const { isEnglish } = useContext(LanguageContext);

  const text = {
    en: {
      title: "Send Booking Request",
      name: "Full Name",
      email: "Email",
      phone: "Phone Number",
      checkIn: "Check-in Date",
      checkOut: "Check-out Date",
      guests: "Number of Guests",
      notes: "Special Requests",
      submit: "Send Request",
      success: "Request sent successfully!",
      error: "Error sending request. Please try again.",
    },
    ar: {
      title: "إرسال طلب حجز",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      checkIn: "تاريخ الوصول",
      checkOut: "تاريخ المغادرة",
      guests: "عدد الضيوف",
      notes: "طلبات خاصة",
      submit: "إرسال الطلب",
      success: "تم إرسال الطلب بنجاح!",
      error: "خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.",
    }
  };

  const labels = isEnglish ? text.en : text.ar;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      checkIn: "",
      checkOut: "",
      guests: "",
      notes: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      console.log("Form values:", values);
      toast.success(labels.success);
      form.reset();
    } catch (error) {
      console.error("Error:", error);
      toast.error(labels.error);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold font-tajawal text-gray-900 mb-6">
        {labels.title}
      </h2>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">{labels.name}</FormLabel>
                <FormControl>
                  <Input className="font-tajawal" {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">{labels.email}</FormLabel>
                <FormControl>
                  <Input type="email" className="font-tajawal" {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">{labels.phone}</FormLabel>
                <FormControl>
                  <Input type="tel" className="font-tajawal" {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="checkIn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-tajawal">{labels.checkIn}</FormLabel>
                  <FormControl>
                    <Input type="date" className="font-tajawal" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="checkOut"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-tajawal">{labels.checkOut}</FormLabel>
                  <FormControl>
                    <Input type="date" className="font-tajawal" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">{labels.guests}</FormLabel>
                <FormControl>
                  <Input type="number" min="1" className="font-tajawal" {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-tajawal">{labels.notes}</FormLabel>
                <FormControl>
                  <Textarea className="font-tajawal" {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full bg-[#33C3F0] hover:bg-[#33C3F0]/90 text-white font-tajawal"
          >
            {labels.submit}
          </Button>
        </form>
      </Form>
    </div>
  );
};
