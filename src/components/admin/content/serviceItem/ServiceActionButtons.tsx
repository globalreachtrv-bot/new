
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
    <div className="flex gap-2 mt-4">
      {onAddItem && (
        <Button 
          variant="outline" 
          onClick={onAddItem}
          className="font-tajawal"
          size="lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          {isEnglish ? "Add Service" : "إضافة خدمة"}
        </Button>
      )}
      
      <Button 
        onClick={onSave}
        className="font-tajawal"
        disabled={isSaving}
        size="lg"
        variant="default"
      >
        <Save className="w-5 h-5 mr-2" />
        {isEnglish ? "Save Changes" : "حفظ التغييرات"}
      </Button>
    </div>
  );
};
