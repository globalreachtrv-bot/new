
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
      className="w-full font-tajawal text-lg"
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
