
import { Button } from "@/components/ui/button";

interface ActionButtonsProps {
  onRedirectHome: () => void;
  onGoBack: () => void;
}

export const ActionButtons = ({ onRedirectHome, onGoBack }: ActionButtonsProps) => {
  return (
    <div className="space-y-3">
      <Button
        onClick={onRedirectHome}
        className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all"
      >
        العودة إلى الصفحة الرئيسية
      </Button>
      <Button
        onClick={onGoBack}
        variant="outline"
        className="w-full bg-white/10 text-white hover:bg-white/20 border-white/30"
      >
        الرجوع للصفحة السابقة
      </Button>
    </div>
  );
};
