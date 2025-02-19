
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./schema";

interface TripDetailsFieldsProps {
  form: UseFormReturn<FormValues>;
  text: Record<string, string>;
  isEnglish: boolean;
}

export const TripDetailsFields = ({ form, text, isEnglish }: TripDetailsFieldsProps) => {
  return (
    <>
      <FormField
        control={form.control}
        name="cabinType"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">{text.cabinType}</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className="font-tajawal bg-white">
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="font-tajawal bg-white">
                <SelectItem value="inside">
                  {isEnglish ? "Inside Cabin" : "كابينة داخلية"}
                </SelectItem>
                <SelectItem value="outside">
                  {isEnglish ? "Outside Cabin" : "كابينة خارجية"}
                </SelectItem>
                <SelectItem value="balcony">
                  {isEnglish ? "Balcony Cabin" : "كابينة مع شرفة"}
                </SelectItem>
              </SelectContent>
            </Select>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="travelDate"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="font-tajawal">{text.travelDate}</FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full pl-3 text-left font-normal bg-white",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "PPP")
                    ) : (
                      <span>{text.selectDate}</span>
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
                  disabled={(date) =>
                    date < new Date() || date > new Date(2025, 12, 31)
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <FormMessage className="font-tajawal" />
          </FormItem>
        )}
      />
    </>
  );
};
