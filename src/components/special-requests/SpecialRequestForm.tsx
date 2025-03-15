import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { specialRequestSchema, type SpecialRequestFormData } from "./schema";

const SpecialRequestForm = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const form = useForm<SpecialRequestFormData>({
    resolver: zodResolver(specialRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      destination: "",
      travelers: "1",
      budget: "economy",
      notes: "",
    },
  });

  async function onSubmit(values: SpecialRequestFormData) {
    console.log("Form values:", values);
    toast.success(isEnglish ? "Request submitted successfully!" : "تم إرسال الطلب بنجاح!");
    form.reset();
    navigate('/');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">{isEnglish ? "Full Name" : "الاسم الكامل"}</FormLabel>
              <FormControl>
                <Input placeholder={isEnglish ? "Full Name" : "الاسم الكامل"} className="font-tajawal" {...field} />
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
              <FormLabel className="font-tajawal">{isEnglish ? "Email" : "البريد الإلكتروني"}</FormLabel>
              <FormControl>
                <Input type="email" placeholder="example@example.com" className="font-tajawal" {...field} />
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
              <FormLabel className="font-tajawal">{isEnglish ? "Phone Number" : "رقم الهاتف"}</FormLabel>
              <FormControl>
                <Input type="tel" placeholder="+1234567890" className="font-tajawal" {...field} />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="destination"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">{isEnglish ? "Preferred Destination" : "الوجهة المفضلة"}</FormLabel>
              <FormControl>
                <Input placeholder={isEnglish ? "e.g., Paris, Maldives" : "مثال: باريس، جزر المالديف"} className="font-tajawal" {...field} />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="travelers"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">{isEnglish ? "Number of Travelers" : "عدد المسافرين"}</FormLabel>
              <FormControl>
                <Input type="number" min="1" placeholder="1" className="font-tajawal" {...field} />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="budget"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">{isEnglish ? "Budget" : "الميزانية"}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="font-tajawal">
                    <SelectValue placeholder={isEnglish ? "Select budget" : "اختر الميزانية"} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="economy" className="font-tajawal">{isEnglish ? "Economy" : "اقتصادية"}</SelectItem>
                  <SelectItem value="standard" className="font-tajawal">{isEnglish ? "Standard" : "قياسية"}</SelectItem>
                  <SelectItem value="luxury" className="font-tajawal">{isEnglish ? "Luxury" : "فاخرة"}</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-tajawal">{isEnglish ? "Additional Notes" : "ملاحظات إضافية"}</FormLabel>
              <FormControl>
                <Textarea placeholder={isEnglish ? "Please provide any additional details..." : "يرجى تقديم أي تفاصيل إضافية..."} className="font-tajawal" {...field} />
              </FormControl>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full font-tajawal">
          {isEnglish ? "Submit Request" : "إرسال الطلب"}
        </Button>
      </form>
    </Form>
  );
};

export default SpecialRequestForm;
