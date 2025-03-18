
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface SubmitButtonProps {
  isEnglish: boolean;
  isLoading?: boolean;
}

export function SubmitButton({ isEnglish, isLoading = false }: SubmitButtonProps) {
  return (
    <Button 
      type="submit" 
      className="w-full bg-gradient-to-r from-[#33C3F0] to-blue-500 hover:from-[#33C3F0]/90 hover:to-blue-600 text-white font-tajawal text-lg py-6"
      disabled={isLoading}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          {isEnglish ? "Submitting..." : "جاري الإرسال..."}
        </div>
      ) : (
        isEnglish ? "Submit Booking Request" : "إرسال طلب الحجز"
      )}
    </Button>
  );
}
