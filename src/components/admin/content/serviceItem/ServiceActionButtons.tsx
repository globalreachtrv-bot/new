
import { Button } from "@/components/ui/button";
import { Save, Plus } from "lucide-react";

interface ServiceActionButtonsProps {
  onAddItem?: () => void;
  onSave: () => void;
  isSaving?: boolean;
  isEnglish: boolean;
}

export const ServiceActionButtons = ({
  onAddItem,
  onSave,
  isSaving = false,
  isEnglish
}: ServiceActionButtonsProps) => {
  return (
    <div className="flex gap-2">
      {onAddItem && (
        <Button 
          variant="outline" 
          onClick={onAddItem}
          className="font-tajawal"
        >
          <Plus className="w-4 h-4 mr-2" />
          {isEnglish ? "Add Service" : "إضافة خدمة"}
        </Button>
      )}
      
      <Button 
        onClick={onSave}
        className="font-tajawal"
        disabled={isSaving}
      >
        <Save className="w-4 h-4 mr-2" />
        {isEnglish ? "Save Changes" : "حفظ التغييرات"}
      </Button>
    </div>
  );
};
