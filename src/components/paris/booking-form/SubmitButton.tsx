
import { Button } from "@/components/ui/button";

interface SubmitButtonProps {
  isEnglish: boolean;
}

export const SubmitButton = ({ isEnglish }: SubmitButtonProps) => {
  return (
    <Button 
      type="submit" 
      className="w-full bg-gradient-to-r from-[#2B4C7E] to-[#567EBF] hover:from-[#1E3557] hover:to-[#3A5A9E] text-white font-tajawal text-lg py-6"
    >
      {isEnglish ? "Send Booking Request" : "إرسال طلب الحجز"}
    </Button>
  );
};
