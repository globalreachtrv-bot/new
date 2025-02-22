
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Save } from "lucide-react"
import { BilingualInput } from "./BilingualInput"

interface ServiceItem {
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  link: string;
}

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

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-bold font-tajawal">
        {isEnglish ? "Services" : "الخدمات"}
      </h4>
      
      {items.map((item, index) => (
        <Card key={index} className="p-4">
          <div className="space-y-4">
            <BilingualInput
              label={isEnglish ? "Service Title" : "عنوان الخدمة"}
              valueEn={item.title.en}
              valueAr={item.title.ar}
              onChange={(language, value) => updateBilingualField(index, 'title', language, value)}
              isEnglish={isEnglish}
            />

            <BilingualInput
              label={isEnglish ? "Description" : "الوصف"}
              valueEn={item.description.en}
              valueAr={item.description.ar}
              onChange={(language, value) => updateBilingualField(index, 'description', language, value)}
              isTextarea
              isEnglish={isEnglish}
            />

            <div>
              <Input
                value={item.link}
                onChange={(e) => updateItem(index, 'link', e.target.value)}
                className="font-tajawal mt-2"
                placeholder="/example"
              />
            </div>
          </div>
        </Card>
      ))}

      <Button 
        onClick={onSave}
        className="font-tajawal"
      >
        <Save className="w-4 h-4 ml-2" />
        {isEnglish ? "Save Changes" : "حفظ التغييرات"}
      </Button>
    </div>
  )
}
