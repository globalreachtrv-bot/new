
import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
  isEnglish: boolean;
}

export const LoadingSpinner = ({ message, isEnglish }: LoadingSpinnerProps) => {
  const loadingText = message || (isEnglish ? "Loading..." : "جاري التحميل...");
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="text-lg font-tajawal">{loadingText}</p>
      </div>
    </div>
  );
};
