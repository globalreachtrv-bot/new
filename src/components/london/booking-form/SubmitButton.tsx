
import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  isEnglish: boolean;
}

export const SubmitButton = ({ isEnglish }: SubmitButtonProps) => {
  return (
    <Button 
      type="submit" 
      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-tajawal text-lg py-6"
    >
      {isEnglish ? "Send Booking Request" : "إرسال طلب الحجز"}
    </Button>
  );
};
