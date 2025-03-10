
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface SubmitButtonProps {
  isEnglish: boolean;
  isLoading?: boolean;
}

export const SubmitButton = ({ isEnglish, isLoading = false }: SubmitButtonProps) => {
  return (
    <Button 
      type="submit" 
      className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-tajawal text-lg py-6"
      disabled={isLoading}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {isEnglish ? "Submitting..." : "جار الإرسال..."}
        </>
      ) : (
        isEnglish ? "Book Now" : "احجز الآن"
      )}
    </Button>
  );
};
