
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Timer } from "lucide-react";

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
        className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all flex justify-center items-center"
      >
        <Home className="w-4 h-4 mr-2" />
        العودة إلى الصفحة الرئيسية
      </Button>
      
      <Button
        onClick={onBack}
        variant="outline"
        className="w-full bg-white/10 text-white hover:bg-white/20 border-white/30 flex justify-center items-center"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        الرجوع للصفحة السابقة
      </Button>
      
      <div className="flex items-center justify-center text-gray-300 text-sm">
        <Timer className="w-4 h-4 mr-2 opacity-70" />
        <p>
          سيتم توجيهك إلى الصفحة الرئيسية خلال <span className="font-bold">{countdown}</span> ثواني
        </p>
      </div>
    </div>
  );
};
