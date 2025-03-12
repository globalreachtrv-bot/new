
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
import { motion } from "framer-motion";

interface DatePickerProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
}

export function DatePicker({ form, isEnglish }: DatePickerProps) {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const { isEnglish: contextIsEnglish } = useContext(LanguageContext);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <FormField
        control={form.control}
        name="date"
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel className={cn("text-white", isEnglish ? "" : "font-tajawal")}>
              {isEnglish ? "Departure Date" : "تاريخ المغادرة"}
            </FormLabel>
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full pl-3 text-left font-normal bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20",
                      !field.value && "text-white/60"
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
              <PopoverContent className="w-auto p-0 bg-slate-800 border-white/20" align="start">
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
                  className="bg-slate-800 text-white"
                />
              </PopoverContent>
            </Popover>
            <FormMessage className="text-red-300" />
          </FormItem>
        )}
      />
    </motion.div>
  );
}
