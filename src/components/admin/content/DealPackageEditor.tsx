
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DealPackage } from "@/types/admin"
import { ImagePlus, Plus, Save, Trash2 } from "lucide-react"
import { BilingualInput } from "./BilingualInput"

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
    const newPackage: DealPackage = {
      title: { en: "", ar: "" },
      description: { en: "", ar: "" },
      price: { en: "", ar: "" },
      image: "",
      link: ""
    };
    onPackageChange([...packages, newPackage]);
  };

  const removePackage = (index: number) => {
    const updatedPackages = packages.filter((_, i) => i !== index);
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
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-bold font-tajawal">
          {isEnglish ? "Deals & Packages" : "العروض والباقات"}
        </h4>
        <Button
          variant="outline"
          onClick={addPackage}
          className="font-tajawal"
        >
          <Plus className="w-4 h-4 ml-2" />
          {isEnglish ? "Add Package" : "إضافة باقة"}
        </Button>
      </div>

      {packages.map((pkg, index) => (
        <Card key={index} className="p-4">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h5 className="font-bold font-tajawal">
                {isEnglish ? `Package ${index + 1}` : `الباقة ${index + 1}`}
              </h5>
              <Button
                variant="destructive"
                size="icon"
                onClick={() => removePackage(index)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <BilingualInput
              label={isEnglish ? "Package Title" : "عنوان الباقة"}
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
              <Label className="font-tajawal">
                {isEnglish ? "Image URL" : "رابط الصورة"}
              </Label>
              <div className="flex gap-2 items-center">
                <Input
                  value={pkg.image}
                  onChange={(e) => updatePackage(index, 'image', e.target.value)}
                  className="font-tajawal mt-2"
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="mt-2"
                  onClick={() => {/* TODO: Implement image upload */}}
                >
                  <ImagePlus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <Label className="font-tajawal">
                {isEnglish ? "Link" : "الرابط"}
              </Label>
              <Input
                value={pkg.link}
                onChange={(e) => updatePackage(index, 'link', e.target.value)}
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
