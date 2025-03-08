
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { format } from "date-fns";
import { useEffect, useState } from "react";

interface DatePickerProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const DatePicker = ({ form, isEnglish }: DatePickerProps) => {
  const [checkoutPlaceholder, setCheckoutPlaceholder] = useState(
    isEnglish ? "Select checkout date" : "اختر تاريخ المغادرة"
  );

  // Handle check-in date changes
  useEffect(() => {
    const checkInDate = form.getValues("date");
    const days = form.getValues("days") || 5;
    
    if (checkInDate) {
      // Set checkout date to X days after check-in date
      const newCheckoutDate = new Date(checkInDate);
      newCheckoutDate.setDate(newCheckoutDate.getDate() + days);
      form.setValue("checkOut", newCheckoutDate);
      
      // Update placeholder with number of days
      setCheckoutPlaceholder(
        isEnglish 
          ? `Checkout date (${days} days per offer)` 
          : `تاريخ المغادرة (${days} أيام حسب العرض)`
      );
    }
  }, [form.getValues("date"), form.getValues("days"), isEnglish, form]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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
                      "pl-3 text-left font-tajawal bg-white",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "dd/MM/yyyy")
                    ) : (
                      <span className="font-tajawal">
                        {isEnglish ? "Select check-in date" : "اختر تاريخ الوصول"}
                      </span>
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
                  disabled={(date) => date < new Date()}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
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
              {isEnglish ? "Check-out Date" : "تاريخ المغادرة"}
            </FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "pl-3 text-left font-tajawal bg-white",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "dd/MM/yyyy")
                    ) : (
                      <span className="font-tajawal">{checkoutPlaceholder}</span>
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
                  disabled={(date) => {
                    const checkInDate = form.getValues("date");
                    return !checkInDate || date <= checkInDate;
                  }}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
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
