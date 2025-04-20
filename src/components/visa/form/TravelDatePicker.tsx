
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface TravelDatePickerProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  travelDateLabel: string;
  selectDateText: string;
}

export const TravelDatePicker = ({ date, setDate, travelDateLabel, selectDateText }: TravelDatePickerProps) => {
  return (
    <div className="space-y-2">
      <Label>{travelDateLabel}</Label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={cn(
              "w-full justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP") : selectDateText}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            initialFocus
            required
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
