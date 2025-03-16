
import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import { ServiceItemCard } from "./serviceItem/ServiceItemCard";
import { ServiceActionButtons } from "./serviceItem/ServiceActionButtons";
import { EmptyServicesView } from "./serviceItem/EmptyServicesView";
import { validateAllServiceItems, type ServiceItem } from "./serviceItem/ServiceItemValidation";

interface ServiceItemEditorProps {
  items: ServiceItem[];
  onItemsChange: (items: ServiceItem[]) => void;
  onSave: () => void;
  isEnglish: boolean;
}

export const ServiceItemEditor = ({
  items,
  onItemsChange,
  onSave,
  isEnglish
}: ServiceItemEditorProps) => {
  const [isSaving, setIsSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const updateItem = (index: number, field: keyof ServiceItem, value: any) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    onItemsChange(updatedItems);
  };

  const updateBilingualField = (
    index: number,
    field: keyof ServiceItem,
    language: 'en' | 'ar',
    value: string
  ) => {
    const updatedItems = [...items];
    const currentValue = updatedItems[index][field] as { en: string; ar: string };
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: {
        ...currentValue,
        [language]: value
      }
    };
    onItemsChange(updatedItems);
  };

  const handleAddItem = () => {
    const newItem: ServiceItem = {
      title: {
        en: "",
        ar: ""
      },
      description: {
        en: "",
        ar: ""
      },
      link: ""
    };
    onItemsChange([...items, newItem]);
  };

  const handleSave = () => {
    setValidationErrors([]);
    const validation = validateAllServiceItems(items, isEnglish);
    
    if (!validation.valid) {
      setValidationErrors(validation.errors);
      return;
    }
    
    setIsSaving(true);
    try {
      onSave();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-bold font-tajawal">
        {isEnglish ? "Services" : "الخدمات"}
      </h4>
      
      {validationErrors.length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {validationErrors.map((error, index) => (
              <div key={index}>{error}</div>
            ))}
          </AlertDescription>
        </Alert>
      )}
      
      {items.length === 0 ? (
        <EmptyServicesView isEnglish={isEnglish} />
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => (
            <ServiceItemCard 
              key={index}
              item={item}
              index={index}
              updateBilingualField={updateBilingualField}
              updateItem={updateItem}
              isEnglish={isEnglish}
            />
          ))}
        </div>
      )}

      <ServiceActionButtons 
        onAddItem={handleAddItem}
        onSave={handleSave}
        isSaving={isSaving}
        isEnglish={isEnglish}
      />
    </div>
  );
};
