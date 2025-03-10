
import React from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { FormNavButtons } from "./FormNavButtons";

interface PersonalInfoFormProps {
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
  formTexts: {
    form: {
      name: string;
      mobile: string;
      email: string;
      submit: string;
      placeholder: {
        name: string;
        mobile: string;
        email: string;
      }
    }
  };
  isEnglish: boolean;
  formVariants: any;
  onPrev: () => void;
}

export const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({
  formData,
  setFormData,
  formTexts,
  isEnglish,
  formVariants,
  onPrev
}) => {
  return (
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

      <FormNavButtons 
        onPrev={onPrev} 
        isEnglish={isEnglish} 
        submitLabel={formTexts.form.submit} 
      />
    </motion.div>
  );
};
