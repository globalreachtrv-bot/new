
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { DatePickerField } from "./DatePickerField";
import { AirportSelect } from "./AirportSelect";

interface TripDetailsFormProps {
  formData: {
    pickupAirport: string;
    returnAirport: string;
    passengers: string;
    name: string;
    mobile: string;
    email: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<{
    pickupAirport: string;
    returnAirport: string;
    passengers: string;
    name: string;
    mobile: string;
    email: string;
  }>>;
  pickupDate: Date | undefined;
  setPickupDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  returnDate: Date | undefined;
  setReturnDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  formTexts: {
    form: {
      pickupAirport: string;
      returnAirport: string;
      passengers: string;
      pickupDate: string;
      returnDate: string;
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
  isEnglish: boolean;
  formVariants: any;
  onNext: () => void;
}

export const TripDetailsForm: React.FC<TripDetailsFormProps> = ({
  formData,
  setFormData,
  pickupDate,
  setPickupDate,
  returnDate,
  setReturnDate,
  formTexts,
  airports,
  isEnglish,
  formVariants,
  onNext
}) => {
  // Update return date when pickup date changes (default to 7 days later)
  useEffect(() => {
    if (pickupDate) {
      setReturnDate(new Date(new Date(pickupDate).setDate(pickupDate.getDate() + 7)));
    }
  }, [pickupDate, setReturnDate]);

  return (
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
        <AirportSelect
          label={formTexts.form.pickupAirport}
          placeholder={formTexts.form.placeholder.pickupAirport}
          value={formData.pickupAirport}
          onChange={(value) => setFormData({...formData, pickupAirport: value})}
          airports={airports}
          required
        />

        <AirportSelect
          label={formTexts.form.returnAirport}
          placeholder={formTexts.form.placeholder.returnAirport}
          value={formData.returnAirport}
          onChange={(value) => setFormData({...formData, returnAirport: value})}
          airports={airports}
          required
        />

        <DatePickerField
          label={formTexts.form.pickupDate}
          date={pickupDate}
          setDate={setPickupDate}
          isEnglish={isEnglish}
          placeholder={formTexts.form.pickupDate}
          disablePast
          required
        />

        <DatePickerField
          label={formTexts.form.returnDate}
          date={returnDate}
          setDate={setReturnDate}
          isEnglish={isEnglish}
          placeholder={formTexts.form.returnDate}
          minDate={pickupDate}
          disablePast
          required
        />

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
          onClick={onNext}
          className="px-4 py-2 bg-accent text-white rounded-lg font-tajawal"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isEnglish ? "Next" : "التالي"}
        </motion.button>
      </div>
    </motion.div>
  );
};
