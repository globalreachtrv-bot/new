
import * as React from "react";
import { useState, useContext, useEffect } from "react";
import { CalendarIcon, Car, MapPin, Users, Mail, Phone } from "lucide-react";
import { format, addDays } from "date-fns";
import { ar } from "date-fns/locale";
import { toast } from "sonner";
import { motion } from "framer-motion";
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
  const [formStep, setFormStep] = useState(0);

  // Update return date when pickup date changes (default to 7 days later)
  useEffect(() => {
    if (pickupDate) {
      setReturnDate(addDays(pickupDate, 7));
    }
  }, [pickupDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupDate || !returnDate) {
      toast.error(isEnglish ? "Please select dates" : "الرجاء اختيار التواريخ");
      return;
    }
    
    onSubmit({ ...formData, pickupDate, returnDate });
    toast.success(
      isEnglish 
        ? "Your booking request has been submitted successfully!" 
        : "تم إرسال طلب الحجز الخاص بك بنجاح!"
    );
    // Reset form after submission
    setFormData({
      pickupAirport: "",
      returnAirport: "",
      passengers: "",
      name: "",
      mobile: "",
      email: ""
    });
    setPickupDate(undefined);
    setReturnDate(undefined);
    setFormStep(0);
  };

  const nextStep = () => {
    if (formStep === 0 && (!formData.pickupAirport || !formData.returnAirport || !pickupDate || !returnDate)) {
      toast.error(isEnglish ? "Please fill all required fields" : "يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    setFormStep(formStep + 1);
  };

  const prevStep = () => {
    setFormStep(formStep - 1);
  };

  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.div 
      className="max-w-4xl mx-auto mb-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-0 shadow-xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-accent/80 to-accent text-white">
          <CardTitle className="font-tajawal text-2xl">
            {formTexts.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {formStep === 0 && (
              <motion.div 
                className="space-y-6"
                initial="hidden"
                animate="visible"
                variants={formVariants}
              >
                <h3 className="text-lg font-medium text-gray-700 font-tajawal">
                  {isEnglish ? "Trip Details" : "تفاصيل الرحلة"}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* مكان استلام وتسليم السيارة */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 font-tajawal">
                      {formTexts.form.pickupAirport} <span className="text-red-500">*</span>
                    </label>
                    <Select 
                      onValueChange={(value) => setFormData({...formData, pickupAirport: value})}
                      value={formData.pickupAirport}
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
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 font-tajawal">
                      {formTexts.form.returnAirport} <span className="text-red-500">*</span>
                    </label>
                    <Select
                      onValueChange={(value) => setFormData({...formData, returnAirport: value})}
                      value={formData.returnAirport}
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
                  </div>

                  {/* تواريخ الاستلام والتسليم */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 font-tajawal">
                      {formTexts.form.pickupDate} <span className="text-red-500">*</span>
                    </label>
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
                          disabled={(date) => date < new Date()}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 font-tajawal">
                      {formTexts.form.returnDate} <span className="text-red-500">*</span>
                    </label>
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
                          disabled={(date) => date < (pickupDate || new Date())}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* عدد الركاب */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700 font-tajawal">
                      {formTexts.form.passengers}
                    </label>
                    <Input
                      type="number"
                      placeholder={formTexts.form.placeholder.passengers}
                      value={formData.passengers}
                      onChange={(e) => setFormData({...formData, passengers: e.target.value})}
                      className="font-tajawal"
                      min="1"
                      max="10"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <motion.button
                    type="button"
                    onClick={nextStep}
                    className="px-4 py-2 bg-accent text-white rounded-lg font-tajawal"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isEnglish ? "Next" : "التالي"}
                  </motion.button>
                </div>
              </motion.div>
            )}

            {formStep === 1 && (
              <motion.div 
                className="space-y-6"
                initial="hidden"
                animate="visible"
                variants={formVariants}
              >
                <h3 className="text-lg font-medium text-gray-700 font-tajawal">
                  {isEnglish ? "Personal Information" : "المعلومات الشخصية"}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* الاسم */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 font-tajawal">
                      {formTexts.form.name} <span className="text-red-500">*</span>
                    </label>
                    <Input
                      placeholder={formTexts.form.placeholder.name}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="font-tajawal"
                      required
                    />
                  </div>

                  {/* رقم الجوال */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 font-tajawal">
                      {formTexts.form.mobile} <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="tel"
                      placeholder={formTexts.form.placeholder.mobile}
                      value={formData.mobile}
                      onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                      className="font-tajawal"
                      dir="ltr"
                      required
                    />
                  </div>

                  {/* البريد الإلكتروني */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700 font-tajawal">
                      {formTexts.form.email} <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="email"
                      placeholder={formTexts.form.placeholder.email}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="font-tajawal"
                      dir="ltr"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-between">
                  <motion.button
                    type="button"
                    onClick={prevStep}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-tajawal"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isEnglish ? "Back" : "رجوع"}
                  </motion.button>
                  
                  <motion.button
                    type="submit"
                    className="px-4 py-2 bg-accent text-white rounded-lg font-tajawal"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {formTexts.form.submit}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
