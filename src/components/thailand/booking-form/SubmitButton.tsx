
import { motion } from "framer-motion";

interface SubmitButtonProps {
  isSubmitting: boolean;
  isEnglish: boolean;
  submitLabel: string;
}

export const SubmitButton = ({ isSubmitting, isEnglish, submitLabel }: SubmitButtonProps) => {
  return (
    <motion.button
      type="submit"
      disabled={isSubmitting}
      className="w-full bg-gradient-to-r from-green-500 to-[#33C3F0] hover:from-green-600 hover:to-[#29A8D2] text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 flex items-center justify-center mt-8"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {isSubmitting ? (
        <div className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
      ) : null}
      {isSubmitting 
        ? (isEnglish ? "Submitting..." : "جاري الإرسال...") 
        : submitLabel}
    </motion.button>
  );
};
