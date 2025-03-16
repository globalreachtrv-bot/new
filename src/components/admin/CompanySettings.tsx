
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { HeaderSettings } from "@/types/admin";

export function CompanySettings({
  headerSettings,
  setHeaderSettings,
  newLogo,
  setNewLogo,
}: {
  headerSettings: HeaderSettings | null;
  setHeaderSettings: (settings: HeaderSettings | null) => void;
  newLogo: File | null;
  setNewLogo: (file: File | null) => void;
}) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();

  const handleSaveHeaderSettings = async () => {
    if (!headerSettings) return;
    
    try {
      let logoUrl = headerSettings.logo_url || "";
      
      // Upload new logo if available
      if (newLogo) {
        const fileName = `${Date.now()}-${newLogo.name}`;
        const { error: uploadError, data } = await supabase.storage
          .from('logos')
          .upload(fileName, newLogo);
          
        if (uploadError) {
          throw uploadError;
        }
        
        if (data) {
          const { data: urlData } = supabase.storage
            .from('logos')
            .getPublicUrl(fileName);
            
          logoUrl = urlData.publicUrl;
        }
      }

      const { error } = await supabase
        .from('header_settings')
        .upsert({
          id: headerSettings.id,
          company_name_en: headerSettings.company_name_en,
          company_name_ar: headerSettings.company_name_ar,
          logo_url: logoUrl
        });

      if (error) {
        throw error;
      }

      setHeaderSettings({
        ...headerSettings,
        logo_url: logoUrl
      });
      
      toast({
        title: isEnglish ? "Success" : "تم بنجاح",
        description: isEnglish 
          ? "Header settings updated successfully"
          : "تم تحديث إعدادات الهيدر بنجاح"
      });
      
      setNewLogo(null);
    } catch (error) {
      console.error('Error saving header settings:', error);
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update header settings"
          : "فشل تحديث إعدادات الهيدر",
        variant: "destructive"
      });
    }
  };

  if (!headerSettings) return null;

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="font-tajawal">
              {isEnglish ? "Company Name (English)" : "اسم الشركة (بالإنجليزية)"}
            </Label>
            <Input
              value={headerSettings.company_name_en}
              onChange={(e) => setHeaderSettings({
                ...headerSettings,
                company_name_en: e.target.value
              })}
              className="font-tajawal mt-2"
            />
          </div>
          <div>
            <Label className="font-tajawal">
              {isEnglish ? "Company Name (Arabic)" : "اسم الشركة (بالعربية)"}
            </Label>
            <Input
              value={headerSettings.company_name_ar}
              onChange={(e) => setHeaderSettings({
                ...headerSettings,
                company_name_ar: e.target.value
              })}
              className="font-tajawal mt-2"
            />
          </div>
        </div>
        <div>
          <Label className="font-tajawal">
            {isEnglish ? "Company Logo" : "شعار الشركة"}
          </Label>
          <div className="mt-2">
            {headerSettings.logo_url && (
              <img 
                src={headerSettings.logo_url} 
                alt="Company Logo"
                className="h-20 w-auto mb-4"
              />
            )}
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setNewLogo(file);
              }}
              className="font-tajawal"
            />
          </div>
        </div>
        <Button 
          onClick={handleSaveHeaderSettings}
          className="font-tajawal"
        >
          <Save className="w-4 h-4 ml-2" />
          {isEnglish ? "Save Settings" : "حفظ الإعدادات"}
        </Button>
      </div>
    </Card>
  );
}
