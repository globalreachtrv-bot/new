
import { Button } from "@/components/ui/button";
import { Save, RotateCcw, Settings, Globe } from "lucide-react";
import { toast } from "sonner";

interface ContentHeaderProps {
  isEnglish: boolean;
  onToggleLanguage: () => void;
  onReset: () => void;
  onSave: () => void;
}

export const ContentHeader = ({
  isEnglish,
  onToggleLanguage,
  onReset,
  onSave
}: ContentHeaderProps) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-4xl font-bold text-primary font-tajawal">
        {isEnglish ? "Content Management" : "إدارة المحتوى"}
      </h1>
      <div className="flex items-center gap-4">
        <Button
          onClick={onToggleLanguage}
          variant="outline"
          className="font-tajawal"
          title={isEnglish ? "التبديل للغة العربية" : "Switch to English"}
        >
          <Globe className="w-4 h-4 ml-2" />
          {isEnglish ? "العربية" : "English"}
        </Button>
        <Button
          onClick={onReset}
          variant="outline"
          className="font-tajawal"
        >
          <RotateCcw className="w-4 h-4 ml-2" />
          {isEnglish ? "Reset Changes" : "إعادة التعيين"}
        </Button>
        <Button
          onClick={onSave}
          className="font-tajawal bg-primary"
        >
          <Save className="w-4 h-4 ml-2" />
          {isEnglish ? "Save Changes" : "حفظ التغييرات"}
        </Button>
        <Button
          variant="outline"
          className="font-tajawal"
          onClick={() => toast.info(isEnglish ? "Settings coming soon" : "الإعدادات قريباً")}
        >
          <Settings className="w-4 h-4 ml-2" />
          {isEnglish ? "Settings" : "الإعدادات"}
        </Button>
      </div>
    </div>
  );
};
