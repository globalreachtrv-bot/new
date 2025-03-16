
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Save, Plus, Trash2 } from "lucide-react"
import { BilingualInput } from "./BilingualInput"

interface DealPackage {
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  price: {
    en: string;
    ar: string;
  };
  image: string;
  link: string;
}

interface DealPackageEditorProps {
  packages: DealPackage[];
  onPackageChange: (packages: DealPackage[]) => void;
  onSave: () => void;
  isEnglish: boolean;
}

export const DealPackageEditor = ({
  packages,
  onPackageChange,
  onSave,
  isEnglish
}: DealPackageEditorProps) => {
  const addPackage = () => {
    onPackageChange([
      ...packages,
      {
        title: { en: "", ar: "" },
        description: { en: "", ar: "" },
        price: { en: "", ar: "" },
        image: "",
        link: ""
      }
    ]);
  };

  const removePackage = (index: number) => {
    const updatedPackages = [...packages];
    updatedPackages.splice(index, 1);
    onPackageChange(updatedPackages);
  };

  const updatePackage = (index: number, field: keyof DealPackage, value: any) => {
    const updatedPackages = [...packages];
    updatedPackages[index] = { ...updatedPackages[index], [field]: value };
    onPackageChange(updatedPackages);
  };

  const updateBilingualField = (
    index: number,
    field: keyof DealPackage,
    language: 'en' | 'ar',
    value: string
  ) => {
    const updatedPackages = [...packages];
    const currentValue = updatedPackages[index][field] as { en: string; ar: string };
    updatedPackages[index] = {
      ...updatedPackages[index],
      [field]: {
        ...currentValue,
        [language]: value
      }
    };
    onPackageChange(updatedPackages);
  };

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-bold font-tajawal">
        {isEnglish ? "Packages" : "الباقات"}
      </h4>
      
      {packages.map((pkg, index) => (
        <Card key={index} className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-md font-bold font-tajawal">
              {isEnglish ? `Package ${index + 1}` : `الباقة ${index + 1}`}
            </h5>
            <Button 
              variant="destructive" 
              size="icon" 
              onClick={() => removePackage(index)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-4">
            <BilingualInput
              label={isEnglish ? "Title" : "العنوان"}
              valueEn={pkg.title.en}
              valueAr={pkg.title.ar}
              onChange={(language, value) => updateBilingualField(index, 'title', language, value)}
              isEnglish={isEnglish}
            />

            <BilingualInput
              label={isEnglish ? "Description" : "الوصف"}
              valueEn={pkg.description.en}
              valueAr={pkg.description.ar}
              onChange={(language, value) => updateBilingualField(index, 'description', language, value)}
              isTextarea
              isEnglish={isEnglish}
            />

            <BilingualInput
              label={isEnglish ? "Price" : "السعر"}
              valueEn={pkg.price.en}
              valueAr={pkg.price.ar}
              onChange={(language, value) => updateBilingualField(index, 'price', language, value)}
              isEnglish={isEnglish}
            />

            <div>
              <Input
                placeholder={isEnglish ? "Image URL" : "رابط الصورة"}
                value={pkg.image}
                onChange={(e) => updatePackage(index, 'image', e.target.value)}
                className="font-tajawal mt-2"
              />
            </div>

            <div>
              <Input
                placeholder={isEnglish ? "Link" : "الرابط"}
                value={pkg.link}
                onChange={(e) => updatePackage(index, 'link', e.target.value)}
                className="font-tajawal mt-2"
              />
            </div>
          </div>
        </Card>
      ))}
      
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          onClick={addPackage}
          className="font-tajawal"
        >
          <Plus className="w-4 h-4 ml-2" />
          {isEnglish ? "Add Package" : "إضافة باقة"}
        </Button>
        
        <Button 
          onClick={onSave}
          className="font-tajawal"
        >
          <Save className="w-4 h-4 ml-2" />
          {isEnglish ? "Save Changes" : "حفظ التغييرات"}
        </Button>
      </div>
    </div>
  )
}
