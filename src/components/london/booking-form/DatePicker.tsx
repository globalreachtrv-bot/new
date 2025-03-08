import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { ar } from 'date-fns/locale';
import { cn } from "@/lib/utils";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { useEffect } from "react";

interface DatePickerProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const DatePicker = ({ form, isEnglish }: DatePickerProps) => {
  // When check-in date changes, automatically update check-out date to be 7 days later
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === 'checkIn' && value.checkIn) {
        const checkInDate = new Date(value.checkIn);
        const checkOutDate = new Date(checkInDate);
        checkOutDate.setDate(checkInDate.getDate() + 7);
        form.setValue('checkOut', checkOutDate);
      }
    });
    
    return () => subscription.unsubscribe();
  }, [form]);

  // Determine which date field to use - default to 'date' but check for the London-specific 'checkIn'/'checkOut' fields
  const dateFieldName = form.getValues("checkIn") !== undefined ? "checkIn" : "date";
  const checkOutFieldName = "checkOut";

  // Single date field case
  if (dateFieldName === "date") {
    return (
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
                  selected={field.value instanceof Date ? field.value : undefined}
                  onSelect={field.onChange}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    );
  }

  // Check-in/check-out fields case for London hotels
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={form.control}
          name="checkIn"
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
                    selected={field.value instanceof Date ? field.value : undefined}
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
          name="checkOut"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="font-tajawal">
                {isEnglish 
                  ? "Check-out Date (7 Days Per Offer)" 
                  : "تاريخ المغادرة في 7 أيام حسب العرض"}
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
                    selected={field.value instanceof Date ? field.value : undefined}
                    onSelect={field.onChange}
                    initialFocus
                    fromDate={form.getValues("checkIn")}
                  />
                </PopoverContent>
              </Popover>
              <FormMessage className="font-tajawal" />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
};
