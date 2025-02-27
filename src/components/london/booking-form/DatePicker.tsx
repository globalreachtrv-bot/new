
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface DatePickerProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export const DatePicker = ({ form, isEnglish }: DatePickerProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        name="nights"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">
              {isEnglish ? "Number of Nights" : "عدد الليالي"}
            </FormLabel>
            <Select 
              onValueChange={field.onChange} 
              defaultValue={field.value}
            >
              <FormControl>
                <SelectTrigger className="bg-white font-tajawal">
                  <SelectValue 
                    placeholder={isEnglish ? "Select nights" : "اختر عدد الليالي"} 
                    className="font-tajawal"
                  />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {[...Array(13)].map((_, i) => (
                  <SelectItem key={i + 1} value={(i + 1).toString()} className="font-tajawal">
                    {i + 1} {isEnglish ? (i === 0 ? "Night" : "Nights") : (i === 0 ? "ليلة" : "ليالي")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </div>
  );
};
