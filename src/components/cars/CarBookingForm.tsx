
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { Airport, FormData } from "./types";

interface CarBookingFormProps {
  text: {
    form: {
      placeholder: {
        pickupAirport: string;
        returnAirport: string;
        passengers: string;
        name: string;
        mobile: string;
        email: string;
      };
      pickupDate: string;
      returnDate: string;
      submit: string;
    };
  };
  isEnglish: boolean;
  airports: Airport[];
  formData: FormData;
  pickupDate?: Date;
  returnDate?: Date;
  onSubmit: (e: React.FormEvent) => void;
  setFormData: (data: FormData) => void;
  setPickupDate: (date: Date | undefined) => void;
  setReturnDate: (date: Date | undefined) => void;
}

export const CarBookingForm = ({
  text,
  isEnglish,
  airports,
  formData,
  pickupDate,
  returnDate,
  onSubmit,
  setFormData,
  setPickupDate,
  setReturnDate
}: CarBookingFormProps) => {
  return (
    <div className="max-w-4xl mx-auto mb-16">
      <Card>
        <CardHeader>
          <CardTitle className="font-tajawal text-2xl">
            {isEnglish ? "Car Booking Form" : "نموذج حجز السيارة"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select 
                onValueChange={(value) => setFormData({...formData, pickupAirport: value})}
              >
                <SelectTrigger className="font-tajawal">
                  <SelectValue placeholder={text.form.placeholder.pickupAirport} />
                </SelectTrigger>
                <SelectContent>
                  {airports.map((airport) => (
                    <SelectItem key={airport.value} value={airport.value}>
                      {airport.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                onValueChange={(value) => setFormData({...formData, returnAirport: value})}
              >
                <SelectTrigger className="font-tajawal">
                  <SelectValue placeholder={text.form.placeholder.returnAirport} />
                </SelectTrigger>
                <SelectContent>
                  {airports.map((airport) => (
                    <SelectItem key={airport.value} value={airport.value}>
                      {airport.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`w-full justify-start text-right font-tajawal ${!pickupDate && "text-muted-foreground"}`}
                  >
                    <CalendarIcon className="ml-2 h-4 w-4" />
                    {pickupDate ? format(pickupDate, "PPP", { locale: !isEnglish ? ar : undefined }) : text.form.pickupDate}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={pickupDate}
                    onSelect={setPickupDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`w-full justify-start text-right font-tajawal ${!returnDate && "text-muted-foreground"}`}
                  >
                    <CalendarIcon className="ml-2 h-4 w-4" />
                    {returnDate ? format(returnDate, "PPP", { locale: !isEnglish ? ar : undefined }) : text.form.returnDate}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={returnDate}
                    onSelect={setReturnDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <Input
                type="number"
                placeholder={text.form.placeholder.passengers}
                value={formData.passengers}
                onChange={(e) => setFormData({...formData, passengers: e.target.value})}
                className="font-tajawal"
              />

              <Input
                placeholder={text.form.placeholder.name}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="font-tajawal"
              />

              <Input
                type="tel"
                placeholder={text.form.placeholder.mobile}
                value={formData.mobile}
                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                className="font-tajawal"
                dir="ltr"
              />

              <Input
                type="email"
                placeholder={text.form.placeholder.email}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="font-tajawal"
                dir="ltr"
              />
            </div>

            <Button type="submit" className="w-full font-tajawal text-lg">
              {text.form.submit}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
