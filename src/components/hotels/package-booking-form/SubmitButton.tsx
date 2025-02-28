
import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  isEnglish: boolean;
}

export const SubmitButton = ({ isEnglish }: SubmitButtonProps) => {
  return (
    <Button 
      type="submit" 
      className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-tajawal text-lg py-6"
    >
      {isEnglish ? "Send Booking Request" : "إرسال طلب الحجز"}
    </Button>
  );
};
