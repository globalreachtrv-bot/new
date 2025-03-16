
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { BilingualInput } from "../BilingualInput";
import { DealPackage } from "@/types/admin";
import { DestinationSelect } from "./DestinationSelect";

interface PackageCardFormProps {
  packageIndex: number;
  packageData: DealPackage;
  onRemove: () => void;
  onUpdateBilingualField: (field: keyof DealPackage, language: 'en' | 'ar', value: string) => void;
  onUpdateField: (field: keyof DealPackage, value: any) => void;
  validationErrors?: string[];
  isEnglish: boolean;
}

export const PackageCardForm = ({
  packageIndex,
  packageData,
  onRemove,
  onUpdateBilingualField,
  onUpdateField,
  validationErrors,
  isEnglish
}: PackageCardFormProps) => {
  return (
    <Card className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h5 className="text-md font-bold font-tajawal">
          {isEnglish ? `Card ${packageIndex + 1}` : `البطاقة ${packageIndex + 1}`}
        </h5>
        <Button 
          variant="destructive" 
          size="icon" 
          onClick={onRemove}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="space-y-4">
        <BilingualInput
          label={isEnglish ? "Title" : "العنوان"}
          valueEn={packageData.title?.en || ""}
          valueAr={packageData.title?.ar || ""}
          onChange={(language, value) => onUpdateBilingualField('title', language, value)}
          isEnglish={isEnglish}
        />

        <BilingualInput
          label={isEnglish ? "Description" : "الوصف"}
          valueEn={packageData.description?.en || ""}
          valueAr={packageData.description?.ar || ""}
          onChange={(language, value) => onUpdateBilingualField('description', language, value)}
          isTextarea
          isEnglish={isEnglish}
        />

        <BilingualInput
          label={isEnglish ? "Price" : "السعر"}
          valueEn={packageData.price?.en || ""}
          valueAr={packageData.price?.ar || ""}
          onChange={(language, value) => onUpdateBilingualField('price', language, value)}
          isEnglish={isEnglish}
        />

        <div>
          <Label className="font-tajawal">
            {isEnglish ? "Image URL" : "رابط الصورة"}
          </Label>
          <Input
            placeholder={isEnglish ? "Image URL" : "رابط الصورة"}
            value={packageData.image || ""}
            onChange={(e) => onUpdateField('image', e.target.value)}
            className="font-tajawal mt-2"
          />
        </div>

        <DestinationSelect 
          value={packageData.link || ""}
          onChange={(value) => onUpdateField('link', value)}
          isEnglish={isEnglish}
        />
        
        {validationErrors && validationErrors.length > 0 && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-md p-3 mt-2">
            <ul className="list-disc list-inside text-sm">
              {validationErrors.map((error, errorIndex) => (
                <li key={errorIndex}>{error}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  );
};
