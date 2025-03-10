
import * as React from "react";
import { useState, useContext } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TripDetailsForm } from "./form-components/TripDetailsForm";
import { PersonalInfoForm } from "./form-components/PersonalInfoForm";
import { FormNavButtons } from "./form-components/FormNavButtons";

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
            {formStep === 0 ? (
              <TripDetailsForm
                formData={formData}
                setFormData={setFormData}
                pickupDate={pickupDate}
                setPickupDate={setPickupDate}
                returnDate={returnDate}
                setReturnDate={setReturnDate}
                formTexts={formTexts}
                airports={airports}
                isEnglish={isEnglish}
                formVariants={formVariants}
                onNext={nextStep}
              />
            ) : (
              <PersonalInfoForm
                formData={formData}
                setFormData={setFormData}
                formTexts={formTexts}
                isEnglish={isEnglish}
                formVariants={formVariants}
                onPrev={prevStep}
              />
            )}
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
