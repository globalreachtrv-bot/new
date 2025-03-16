
import { useToast } from "@/components/ui/use-toast"
import { useState } from "react"
import { DealPackage } from "@/types/admin"
import { PackageCardForm } from "./dealPackage/PackageCardForm"
import { EmptyPackagesView } from "./dealPackage/EmptyPackagesView"
import { ActionButtons } from "./dealPackage/ActionButtons"
import { validatePackage, ValidationErrors } from "./dealPackage/PackageValidation"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { useNavigate } from "react-router-dom"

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
  const navigate = useNavigate();
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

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
    const newValidationErrors: ValidationErrors = {};
    
    packages.forEach((pkg, index) => {
      const errors = validatePackage(pkg, isEnglish);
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

  const navigateToOffers = () => {
    navigate("/packages2"); // Navigate to the offers page
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-bold font-tajawal">
          {isEnglish ? "Hot Deals Cards" : "بطاقات العروض المميزة"}
        </h4>
        
        <Button 
          variant="secondary"
          onClick={navigateToOffers}
          className="font-tajawal"
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          {isEnglish ? "View Offers Page" : "العروض"}
        </Button>
      </div>
      
      {packages && packages.length > 0 ? (
        packages.map((pkg, index) => (
          <PackageCardForm
            key={index}
            packageIndex={index}
            packageData={pkg}
            onRemove={() => removePackage(index)}
            onUpdateBilingualField={(field, language, value) => 
              updateBilingualField(index, field, language, value)
            }
            onUpdateField={(field, value) => updatePackage(index, field, value)}
            validationErrors={validationErrors[index]}
            isEnglish={isEnglish}
          />
        ))
      ) : (
        <EmptyPackagesView isEnglish={isEnglish} />
      )}
      
      <ActionButtons
        onAddPackage={addPackage}
        onSave={handleSave}
        isSaving={isSaving}
        isEnglish={isEnglish}
      />
    </div>
  );
};
