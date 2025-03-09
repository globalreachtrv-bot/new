
import { CalendarIcon } from "lucide-react";
import { useState, useContext } from "react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { LanguageContext } from "../../../App";

interface DatePickerProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export function DatePicker({ form, isEnglish }: DatePickerProps) {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const { isEnglish: contextIsEnglish } = useContext(LanguageContext);

  return (
    <FormField
      control={form.control}
      name="date"
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel className={cn(isEnglish ? "" : "font-tajawal")}>
            {isEnglish ? "Departure Date" : "تاريخ المغادره حسب العرض 11 يوم"}
          </FormLabel>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full pl-3 text-left font-normal",
                    !field.value && "text-muted-foreground"
                  )}
                >
                  {field.value ? (
                    format(field.value, "PPP", {
                      locale: isEnglish ? undefined : ar,
                    })
                  ) : (
                    <span>{isEnglish ? "Select date" : "اختر التاريخ"}</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={(date) => {
                  field.onChange(date);
                  setCalendarOpen(false);
                }}
                disabled={(date) => {
                  // Disable dates before today
                  return date < new Date();
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
