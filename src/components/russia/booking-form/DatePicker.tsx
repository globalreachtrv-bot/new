
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "@/components/moscow/booking-form/types";
import { format, addDays } from "date-fns";
import { ar } from "date-fns/locale";
import { useEffect } from "react";

interface DatePickerProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const DatePicker = ({ form, isEnglish }: DatePickerProps) => {
  // Set checkout date to 10 days after check-in date whenever check-in date changes
  useEffect(() => {
    const checkInDate = form.watch("date");
    if (checkInDate) {
      const checkOutDate = addDays(new Date(checkInDate), 10);
      form.setValue("checkOut", checkOutDate);
    }
  }, [form.watch("date")]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FormField
        control={form.control}
        name="date"
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel className="font-tajawal">
              {isEnglish ? "Check-in Date" : "تاريخ الوصول"}
            </FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full pl-3 text-left font-normal bg-white font-tajawal hover:bg-gray-100 transition-colors",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "PPP", { locale: isEnglish ? undefined : ar })
                    ) : (
                      <span>{isEnglish ? "Select date" : "اختر التاريخ"}</span>
                    )}
                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-white" align="start">
                <Calendar
                  mode="single"
                  selected={field.value}
                  onSelect={field.onChange}
                  disabled={(date) => date < new Date()}
                  initialFocus
                  locale={isEnglish ? undefined : ar}
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="checkOut"
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel className="font-tajawal">
              {isEnglish ? "Check-out Date (10 Days Per Offer)" : "تاريخ المغادرة حسب مدة العرض"}
            </FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full pl-3 text-left font-normal bg-white font-tajawal hover:bg-gray-100 transition-colors",
                      !field.value && "text-muted-foreground"
                    )}
                    disabled={true} // Disabled to enforce fixed stay duration
                  >
                    {field.value ? (
                      format(field.value, "PPP", { locale: isEnglish ? undefined : ar })
                    ) : (
                      <span>{isEnglish ? "Select date" : "اختر التاريخ"}</span>
                    )}
                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-white" align="start">
                <Calendar
                  mode="single"
                  selected={field.value}
                  onSelect={field.onChange}
                  disabled={(date) => true} // Always disabled as we auto-calculate this
                  initialFocus
                  locale={isEnglish ? undefined : ar}
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </div>
  );
};
