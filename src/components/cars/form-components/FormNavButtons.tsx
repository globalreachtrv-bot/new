
import React from "react";
import { motion } from "framer-motion";

interface FormNavButtonsProps {
  onPrev: () => void;
  isEnglish: boolean;
  submitLabel: string;
}

export const FormNavButtons: React.FC<FormNavButtonsProps> = ({
  onPrev,
  isEnglish,
  submitLabel
}) => {
  return (
    <div className="flex justify-between">
      <motion.button
        type="button"
        onClick={onPrev}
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
        {submitLabel}
      </motion.button>
    </div>
  );
};
