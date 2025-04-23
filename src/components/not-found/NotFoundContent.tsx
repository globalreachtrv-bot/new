
import { Button } from "@/components/ui/button";

interface NotFoundContentProps {
  countdown: number;
  onRedirectHome: () => void;
  onGoBack: () => void;
}

export const NotFoundContent = ({ countdown, onRedirectHome, onGoBack }: NotFoundContentProps) => {
  return (
    <>
      <h1 className="text-6xl font-bold mb-4 text-white">404</h1>
      <p className="text-xl text-gray-200 mb-6 font-tajawal">عذراً، الصفحة التي تبحث عنها غير موجودة</p>
      <p className="text-gray-300 mb-6 font-tajawal">
        سيتم توجيهك إلى الصفحة الرئيسية خلال {countdown} ثواني
      </p>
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
    </>
  );
};
