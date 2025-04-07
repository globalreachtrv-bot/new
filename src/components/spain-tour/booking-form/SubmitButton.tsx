
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../../App";

interface SubmitButtonProps {
  isLoading?: boolean;
}

export const SubmitButton = ({ isLoading = false }: SubmitButtonProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <Button 
      type="submit" 
      className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-tajawal text-lg py-6"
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
