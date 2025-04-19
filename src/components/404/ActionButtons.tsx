
import { Button } from "@/components/ui/button";

interface ActionButtonsProps {
  onHome: () => void;
  onBack: () => void;
  countdown: number;
}

export const ActionButtons = ({ onHome, onBack, countdown }: ActionButtonsProps) => {
  return (
    <div className="space-y-3">
      <Button
        onClick={onHome}
        className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all"
      >
        العودة إلى الصفحة الرئيسية
      </Button>
      <Button
        onClick={onBack}
        variant="outline"
        className="w-full bg-white/10 text-white hover:bg-white/20 border-white/30"
      >
        الرجوع للصفحة السابقة
      </Button>
      <p className="text-gray-300 text-center">
        سيتم توجيهك إلى الصفحة الرئيسية خلال {countdown} ثواني
      </p>
    </div>
  );
};
