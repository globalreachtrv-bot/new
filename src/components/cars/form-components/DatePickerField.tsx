
import React from "react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

interface DatePickerFieldProps {
  label: string;
  date: Date | undefined;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  isEnglish: boolean;
  placeholder: string;
  minDate?: Date | undefined;
  disablePast?: boolean;
  required?: boolean;
}

export const DatePickerField: React.FC<DatePickerFieldProps> = ({
  label,
  date,
  setDate,
  isEnglish,
  placeholder,
  minDate,
  disablePast = false,
  required = false
}) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700 font-tajawal">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`w-full justify-start text-right font-tajawal ${!date && "text-muted-foreground"}`}
          >
            <CalendarIcon className="ml-2 h-4 w-4" />
            {date ? format(date, "PPP", { locale: !isEnglish ? ar : undefined }) : placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            initialFocus
            disabled={(currentDate) => {
              if (disablePast && currentDate < new Date(new Date().setHours(0, 0, 0, 0))) {
                return true;
              }
              if (minDate && currentDate < minDate) {
                return true;
              }
              return false;
            }}
            locale={!isEnglish ? ar : undefined}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
