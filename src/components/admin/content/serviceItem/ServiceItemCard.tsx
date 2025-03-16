
import { Card } from "@/components/ui/card"
import { BilingualInput } from "../BilingualInput"
import { Input } from "@/components/ui/input"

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

interface ServiceItemCardProps {
  item: ServiceItem;
  index: number;
  updateBilingualField: (
    index: number,
    field: keyof ServiceItem,
    language: 'en' | 'ar',
    value: string
  ) => void;
  updateItem: (index: number, field: keyof ServiceItem, value: any) => void;
  isEnglish: boolean;
}

export const ServiceItemCard = ({
  item,
  index,
  updateBilingualField,
  updateItem,
  isEnglish
}: ServiceItemCardProps) => {
  return (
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
  );
};
