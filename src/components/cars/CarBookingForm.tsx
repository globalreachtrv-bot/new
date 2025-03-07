
import * as React from "react";
import { useState, useContext } from "react";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { toast } from "sonner";
import { LanguageContext } from "../../App";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CarBookingFormProps {
  onSubmit: (formData: any) => void;
  formTexts: {
    title: string;
    form: {
      pickupAirport: string;
      returnAirport: string;
      passengers: string;
      pickupDate: string;
      returnDate: string;
      name: string;
      mobile: string;
      email: string;
      submit: string;
      placeholder: {
        pickupAirport: string;
        returnAirport: string;
        passengers: string;
        name: string;
        mobile: string;
        email: string;
      }
    }
  };
  airports: { value: string; label: string }[];
}

export const CarBookingForm: React.FC<CarBookingFormProps> = ({ onSubmit, formTexts, airports }) => {
  const { isEnglish } = useContext(LanguageContext);
  const [pickupDate, setPickupDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();
  const [formData, setFormData] = useState({
    pickupAirport: "",
    returnAirport: "",
    passengers: "",
    name: "",
    mobile: "",
    email: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupDate || !returnDate) {
      toast.error(isEnglish ? "Please select dates" : "الرجاء اختيار التواريخ");
      return;
    }
    
    onSubmit({ ...formData, pickupDate, returnDate });
  };

  return (
    <div className="max-w-4xl mx-auto mb-16">
      <Card>
        <CardHeader>
          <CardTitle className="font-tajawal text-2xl">
            {formTexts.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* مكان استلام وتسليم السيارة */}
              <Select 
                onValueChange={(value) => setFormData({...formData, pickupAirport: value})}
              >
                <SelectTrigger className="font-tajawal">
                  <SelectValue placeholder={formTexts.form.placeholder.pickupAirport} />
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
                  <SelectValue placeholder={formTexts.form.placeholder.returnAirport} />
                </SelectTrigger>
                <SelectContent>
                  {airports.map((airport) => (
                    <SelectItem key={airport.value} value={airport.value}>
                      {airport.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* تواريخ الاستلام والتسليم */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`w-full justify-start text-right font-tajawal ${!pickupDate && "text-muted-foreground"}`}
                  >
                    <CalendarIcon className="ml-2 h-4 w-4" />
                    {pickupDate ? format(pickupDate, "PPP", { locale: !isEnglish ? ar : undefined }) : formTexts.form.pickupDate}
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
                    {returnDate ? format(returnDate, "PPP", { locale: !isEnglish ? ar : undefined }) : formTexts.form.returnDate}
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

              {/* عدد الركاب والاسم */}
              <Input
                type="number"
                placeholder={formTexts.form.placeholder.passengers}
                value={formData.passengers}
                onChange={(e) => setFormData({...formData, passengers: e.target.value})}
                className="font-tajawal"
              />

              <Input
                placeholder={formTexts.form.placeholder.name}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="font-tajawal"
              />

              {/* رقم الجوال والبريد الإلكتروني */}
              <Input
                type="tel"
                placeholder={formTexts.form.placeholder.mobile}
                value={formData.mobile}
                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                className="font-tajawal"
                dir="ltr"
              />

              <Input
                type="email"
                placeholder={formTexts.form.placeholder.email}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="font-tajawal"
                dir="ltr"
              />
            </div>

            <Button type="submit" className="w-full font-tajawal text-lg">
              {formTexts.form.submit}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
