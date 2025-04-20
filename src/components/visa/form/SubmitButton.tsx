
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface SubmitButtonProps {
  isSubmitting: boolean;
  submitText: string;
}

export const SubmitButton = ({ isSubmitting, submitText }: SubmitButtonProps) => {
  return (
    <Button 
      type="submit" 
      className="w-full font-tajawal"
      disabled={isSubmitting}
    >
      {isSubmitting ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : null}
      {submitText}
    </Button>
  );
};
