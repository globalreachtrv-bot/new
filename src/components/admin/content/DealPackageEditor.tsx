
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Save, Plus, Trash2, ExternalLink } from "lucide-react"
import { BilingualInput } from "./BilingualInput"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { useState } from "react"
import { Loader2 } from "lucide-react"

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
  isSaving?: boolean;
}

export const DealPackageEditor = ({
  packages,
  onPackageChange,
  onSave,
  isEnglish,
  isSaving = false
}: DealPackageEditorProps) => {
  const { toast } = useToast();
  const [validationErrors, setValidationErrors] = useState<Record<number, string[]>>({});

  const validatePackage = (pkg: DealPackage, index: number): string[] => {
    const errors: string[] = [];
    
    if (!pkg.title.en.trim() || !pkg.title.ar.trim()) {
      errors.push(isEnglish ? "Title is required in both languages" : "العنوان مطلوب باللغتين");
    }
    
    if (!pkg.description.en.trim() || !pkg.description.ar.trim()) {
      errors.push(isEnglish ? "Description is required in both languages" : "الوصف مطلوب باللغتين");
    }
    
    if (!pkg.price.en.trim() || !pkg.price.ar.trim()) {
      errors.push(isEnglish ? "Price is required in both languages" : "السعر مطلوب باللغتين");
    }
    
    if (!pkg.image.trim()) {
      errors.push(isEnglish ? "Image URL is required" : "رابط الصورة مطلوب");
    }
    
    return errors;
  };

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
    
    // Remove validation errors for this package
    const newValidationErrors = { ...validationErrors };
    delete newValidationErrors[index];
    setValidationErrors(newValidationErrors);
  };

  const updatePackage = (index: number, field: keyof DealPackage, value: any) => {
    const updatedPackages = [...packages];
    updatedPackages[index] = { ...updatedPackages[index], [field]: value };
    onPackageChange(updatedPackages);
    
    // Clear validation errors for this package
    const newValidationErrors = { ...validationErrors };
    delete newValidationErrors[index];
    setValidationErrors(newValidationErrors);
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
    
    // Clear validation errors for this package
    const newValidationErrors = { ...validationErrors };
    delete newValidationErrors[index];
    setValidationErrors(newValidationErrors);
  };

  const handleSave = async () => {
    // Validate all packages before saving
    let hasErrors = false;
    const newValidationErrors: Record<number, string[]> = {};
    
    packages.forEach((pkg, index) => {
      const errors = validatePackage(pkg, index);
      if (errors.length > 0) {
        newValidationErrors[index] = errors;
        hasErrors = true;
      }
    });
    
    if (hasErrors) {
      setValidationErrors(newValidationErrors);
      toast({
        title: isEnglish ? "Validation Error" : "خطأ في التحقق",
        description: isEnglish 
          ? "Please fix the validation errors before saving" 
          : "يرجى إصلاح أخطاء التحقق قبل الحفظ",
        variant: "destructive",
      });
      return;
    }
    
    // Clear validation errors
    setValidationErrors({});
    
    // Call the save function
    onSave();
  };

  const getDestinationOptions = () => {
    return [
      { value: "/cairo-hotels", label: isEnglish ? "Cairo Hotels" : "فنادق القاهرة" },
      { value: "/paris-offer", label: isEnglish ? "Paris Offer" : "عرض باريس" },
      { value: "/moscow-offers", label: isEnglish ? "Moscow Offers" : "عروض موسكو" },
      { value: "/london-tour", label: isEnglish ? "London Tour" : "جولة لندن" },
      { value: "/mauritius-magic", label: isEnglish ? "Mauritius Magic" : "سحر موريشيوس" },
      { value: "/bali-magic", label: isEnglish ? "Bali Magic" : "سحر بالي" },
      { value: "/maldives-offer", label: isEnglish ? "Maldives Offer" : "عرض المالديف" },
      { value: "/seychelles-magic", label: isEnglish ? "Seychelles Magic" : "سحر سيشل" },
    ];
  };

  console.log('Rendering DealPackageEditor with packages:', packages);

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-bold font-tajawal">
        {isEnglish ? "Hot Deals Cards" : "بطاقات العروض المميزة"}
      </h4>
      
      {packages && packages.length > 0 ? (
        packages.map((pkg, index) => (
          <Card key={index} className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h5 className="text-md font-bold font-tajawal">
                {isEnglish ? `Card ${index + 1}` : `البطاقة ${index + 1}`}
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
                valueEn={pkg.title?.en || ""}
                valueAr={pkg.title?.ar || ""}
                onChange={(language, value) => updateBilingualField(index, 'title', language, value)}
                isEnglish={isEnglish}
              />

              <BilingualInput
                label={isEnglish ? "Description" : "الوصف"}
                valueEn={pkg.description?.en || ""}
                valueAr={pkg.description?.ar || ""}
                onChange={(language, value) => updateBilingualField(index, 'description', language, value)}
                isTextarea
                isEnglish={isEnglish}
              />

              <BilingualInput
                label={isEnglish ? "Price" : "السعر"}
                valueEn={pkg.price?.en || ""}
                valueAr={pkg.price?.ar || ""}
                onChange={(language, value) => updateBilingualField(index, 'price', language, value)}
                isEnglish={isEnglish}
              />

              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "Image URL" : "رابط الصورة"}
                </Label>
                <Input
                  placeholder={isEnglish ? "Image URL" : "رابط الصورة"}
                  value={pkg.image || ""}
                  onChange={(e) => updatePackage(index, 'image', e.target.value)}
                  className="font-tajawal mt-2"
                />
              </div>

              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "Destination Link" : "رابط الوجهة"}
                </Label>
                <div className="flex gap-2 mt-2">
                  <select
                    value={pkg.link || ""}
                    onChange={(e) => updatePackage(index, 'link', e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-tajawal"
                  >
                    <option value="">{isEnglish ? "Select destination..." : "اختر الوجهة..."}</option>
                    {getDestinationOptions().map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {pkg.link && (
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => window.open(pkg.link, '_blank')}
                      title={isEnglish ? "Open link" : "فتح الرابط"}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
              
              {validationErrors[index] && validationErrors[index].length > 0 && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-md p-3 mt-2">
                  <ul className="list-disc list-inside text-sm">
                    {validationErrors[index].map((error, errorIndex) => (
                      <li key={errorIndex}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>
        ))
      ) : (
        <div className="text-center p-6 border border-dashed rounded-md">
          <p className="text-gray-500 font-tajawal">
            {isEnglish ? "No deal cards added yet. Click 'Add Card' to create one." : "لم تتم إضافة بطاقات عروض حتى الآن. انقر على 'إضافة بطاقة' لإنشاء واحدة."}
          </p>
        </div>
      )}
      
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          onClick={addPackage}
          className="font-tajawal"
        >
          <Plus className="w-4 h-4 mr-2" />
          {isEnglish ? "Add Card" : "إضافة بطاقة"}
        </Button>
        
        <Button 
          onClick={handleSave}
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
              {isEnglish ? "Save Changes" : "حفظ التغييرات"}
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
