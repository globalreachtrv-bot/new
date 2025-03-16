
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { cn } from "@/lib/utils";

interface DatePickerProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export function DatePicker({ form, isEnglish }: DatePickerProps) {
  const today = new Date();
  const inTwoMonths = new Date();
  inTwoMonths.setMonth(today.getMonth() + 2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    variant="outline"
                    className={cn(
                      "w-full pl-3 text-right rtl:text-right font-tajawal",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "PPP")
                    ) : (
                      <span>{isEnglish ? "Select date" : "اختر التاريخ"}</span>
                    )}
                    <CalendarIcon className="mr-auto h-4 w-4 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={field.value}
                  onSelect={field.onChange}
                  disabled={(date) => date < today}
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
              {isEnglish ? "Check-out Date" : "تاريخ المغادرة"}
            </FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full pl-3 text-right rtl:text-right font-tajawal",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "PPP")
                    ) : (
                      <span>{isEnglish ? "Select date" : "اختر التاريخ"}</span>
                    )}
                    <CalendarIcon className="mr-auto h-4 w-4 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={field.value}
                  onSelect={field.onChange}
                  disabled={(date) => date < form.getValues().date || date < today}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </div>
  );
}
