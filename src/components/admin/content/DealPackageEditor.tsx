
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DealPackage } from "@/types/admin"
import { ImagePlus, Plus, Save, Trash2 } from "lucide-react"
import { BilingualInput } from "./BilingualInput"

interface DealPackageEditorProps {
  items: DealPackage[];
  onItemsChange: (items: DealPackage[]) => void;
  onSave: () => void;
  isEnglish: boolean;
}

export const DealPackageEditor = ({ 
  items, 
  onItemsChange,
  onSave,
  isEnglish 
}: DealPackageEditorProps) => {
  const addPackage = () => {
    const newPackage: DealPackage = {
      title_en: "",
      title_ar: "",
      description_en: "",
      description_ar: "",
      image_url: "",
      price: "",
      days: "",
      destination: ""
    };
    onItemsChange([...items, newPackage]);
  };

  const removePackage = (index: number) => {
    const updatedPackages = items.filter((_, i) => i !== index);
    onItemsChange(updatedPackages);
  };

  const updatePackage = (index: number, field: keyof DealPackage, value: any) => {
    const updatedPackages = [...items];
    updatedPackages[index] = { ...updatedPackages[index], [field]: value };
    onItemsChange(updatedPackages);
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
          <Plus className="w-4 h-4 mr-2" />
          {isEnglish ? "Add Package" : "إضافة باقة"}
        </Button>
      </div>

      {items.map((pkg, index) => (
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "Package Title (English)" : "عنوان الباقة (بالإنجليزية)"}
                </Label>
                <Input
                  value={pkg.title_en}
                  onChange={(e) => updatePackage(index, 'title_en', e.target.value)}
                  className="font-tajawal mt-2"
                />
              </div>
              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "Package Title (Arabic)" : "عنوان الباقة (بالعربية)"}
                </Label>
                <Input
                  value={pkg.title_ar}
                  onChange={(e) => updatePackage(index, 'title_ar', e.target.value)}
                  className="font-tajawal mt-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "Description (English)" : "الوصف (بالإنجليزية)"}
                </Label>
                <Input
                  value={pkg.description_en}
                  onChange={(e) => updatePackage(index, 'description_en', e.target.value)}
                  className="font-tajawal mt-2"
                />
              </div>
              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "Description (Arabic)" : "الوصف (بالعربية)"}
                </Label>
                <Input
                  value={pkg.description_ar}
                  onChange={(e) => updatePackage(index, 'description_ar', e.target.value)}
                  className="font-tajawal mt-2"
                />
              </div>
            </div>

            <div>
              <Label className="font-tajawal">
                {isEnglish ? "Price" : "السعر"}
              </Label>
              <Input
                value={pkg.price || ""}
                onChange={(e) => updatePackage(index, 'price', e.target.value)}
                className="font-tajawal mt-2"
              />
            </div>

            <div>
              <Label className="font-tajawal">
                {isEnglish ? "Image URL" : "رابط الصورة"}
              </Label>
              <div className="flex gap-2 items-center">
                <Input
                  value={pkg.image_url || ""}
                  onChange={(e) => updatePackage(index, 'image_url', e.target.value)}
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
                {isEnglish ? "Destination" : "الوجهة"}
              </Label>
              <Input
                value={pkg.destination || ""}
                onChange={(e) => updatePackage(index, 'destination', e.target.value)}
                className="font-tajawal mt-2"
              />
            </div>

            <div>
              <Label className="font-tajawal">
                {isEnglish ? "Days" : "الأيام"}
              </Label>
              <Input
                value={pkg.days || ""}
                onChange={(e) => updatePackage(index, 'days', e.target.value)}
                className="font-tajawal mt-2"
              />
            </div>
          </div>
        </Card>
      ))}

      <Button 
        onClick={onSave}
        className="font-tajawal"
      >
        <Save className="w-4 h-4 mr-2" />
        {isEnglish ? "Save Changes" : "حفظ التغييرات"}
      </Button>
    </div>
  )
}
