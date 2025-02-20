
import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  isEnglish: boolean;
}

export const SubmitButton = ({ isEnglish }: SubmitButtonProps) => {
  return (
    <Button 
      type="submit" 
      className="w-full bg-gradient-to-r from-[#9C1A2C] to-[#ea384c] hover:from-[#7B1522] hover:to-[#d41f32] text-white font-tajawal text-lg py-6"
    >
      {isEnglish ? "Send Booking Request" : "إرسال طلب الحجز"}
    </Button>
  );
};
