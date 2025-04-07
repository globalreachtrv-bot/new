
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "@/components/poland-tour/form/types";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useContext } from "react";
import { LanguageContext } from "../../../App";

interface SpainDatePickerProps {
  form: UseFormReturn<FormValues>;
}

export const SpainDatePicker = ({ form }: SpainDatePickerProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <FormField
      control={form.control}
      name="date"
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel className="font-tajawal text-white">
            {isEnglish ? "Travel Date" : "تاريخ السفر"}
          </FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full pl-3 text-left font-normal bg-white/10 backdrop-blur-md border-white/30 text-white font-tajawal hover:bg-white/20 transition-colors",
                    !field.value && "text-white/60"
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
            <PopoverContent className="w-auto p-0 bg-slate-800 text-white border-white/20" align="start">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={field.onChange}
                disabled={(date) => date < new Date()}
                initialFocus
                locale={isEnglish ? undefined : ar}
                className="bg-slate-800 text-white"
              />
            </PopoverContent>
          </Popover>
          <FormMessage className="font-tajawal text-red-300" />
        </FormItem>
      )}
    />
  );
};
