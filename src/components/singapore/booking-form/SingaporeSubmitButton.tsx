
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface SingaporeSubmitButtonProps {
  isEnglish: boolean;
  isLoading?: boolean;
}

export const SingaporeSubmitButton = ({ isEnglish, isLoading = false }: SingaporeSubmitButtonProps) => {
  return (
    <Button 
      type="submit" 
      className="w-full bg-gradient-to-r from-[#33C3F0] to-[#6366F1] hover:from-[#2BB3E0] hover:to-[#5354E1] text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition duration-300 hover:scale-105 font-tajawal"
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
