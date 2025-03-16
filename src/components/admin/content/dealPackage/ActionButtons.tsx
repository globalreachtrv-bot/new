
import { Button } from "@/components/ui/button";
import { Plus, Save, Loader2, Tags } from "lucide-react";

interface ActionButtonsProps {
  onAddPackage: () => void;
  onSave: () => void;
  isSaving: boolean;
  isEnglish: boolean;
}

export const ActionButtons = ({ 
  onAddPackage, 
  onSave, 
  isSaving, 
  isEnglish 
}: ActionButtonsProps) => {
  return (
    <div className="flex gap-2">
      <Button 
        variant="outline" 
        onClick={onAddPackage}
        className="font-tajawal"
      >
        <Plus className="w-4 h-4 mr-2" />
        {isEnglish ? "Add Offer Card" : "إضافة بطاقة عرض"}
      </Button>
      
      <Button 
        onClick={onSave}
        className="font-tajawal"
        disabled={isSaving}
      >
        {isSaving ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            {isEnglish ? "Saving..." : "جاري الحفظ..."}
          </>
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" />
            {isEnglish ? "Save Offers" : "حفظ العروض"}
          </>
        )}
      </Button>
    </div>
  );
};
