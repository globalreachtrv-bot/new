
import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  isSubmitting: boolean;
  isEnglish: boolean;
  submitLabel: string;
}

export const SubmitButton = ({ isSubmitting, isEnglish, submitLabel }: SubmitButtonProps) => {
  return (
    <Button
      type="submit"
      disabled={isSubmitting}
      className="w-full mt-6 py-6 text-lg font-medium bg-gradient-to-r from-green-500 to-[#33C3F0] hover:from-green-600 hover:to-[#33C3F0]/90 text-white rounded-xl transform transition-all duration-200 hover:scale-[1.01] hover:shadow-lg"
    >
      {isSubmitting ? (
        <div className="flex items-center justify-center">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {isEnglish ? "Submitting..." : "جاري الإرسال..."}
        </div>
      ) : (
        submitLabel
      )}
    </Button>
  );
};
