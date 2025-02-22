import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Save, ImagePlus, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";

interface BilingualText {
  en: string;
  ar: string;
}

interface DealPackage {
  title: BilingualText;
  description: BilingualText;
  price: BilingualText;
  image: string;
  link: string;
}

interface ContentItem {
  title: BilingualText;
  description: BilingualText;
  link: string;
}

interface ContentSection {
  title: BilingualText;
  packages?: DealPackage[];
  items?: ContentItem[];
}

interface WebsiteContent {
  [key: string]: ContentSection;
}

export function ContentSettings({
  websiteContent,
  setWebsiteContent,
}: {
  websiteContent: WebsiteContent;
  setWebsiteContent: (content: WebsiteContent) => void;
}) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();

  const handleSaveContent = async (section: string) => {
    const contentToSave = websiteContent[section];
    
    const { error } = await supabase
      .from('website_content')
      .update({ 
        content: contentToSave as unknown as Json,
        last_updated: new Date().toISOString()
      })
      .eq('section', section);

    if (error) {
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? `Failed to update ${section} content`
          : `فشل تحديث محتوى ${section}`,
        variant: "destructive"
      });
      return;
    }

    await supabase
      .from('content_updates')
      .insert({
        section: section,
        changes: contentToSave as unknown as Json,
        updated_at: new Date().toISOString()
      });

    toast({
      title: isEnglish ? "Success" : "تم بنجاح",
      description: isEnglish 
        ? `${section} content updated successfully`
        : `تم تحديث محتوى ${section} بنجاح`
    });
  };

  const updateSectionContent = (
    section: string,
    field: string,
    value: any,
    index?: number,
    subfield?: string
  ) => {
    const newContent = { ...websiteContent } as WebsiteContent;
    
    if (index !== undefined && subfield && newContent[section]) {
      if (field in (newContent[section].packages?.[index] ?? {})) {
        const packages = [...(newContent[section].packages || [])];
        const updatedPackage = { ...packages[index] };
        if (typeof updatedPackage[field as keyof DealPackage] === 'object') {
          (updatedPackage[field as keyof DealPackage] as BilingualText)[subfield as keyof BilingualText] = value;
        }
        packages[index] = updatedPackage;
        newContent[section] = {
          ...newContent[section],
          packages
        };
      } else if (field in (newContent[section].items?.[index] ?? {})) {
        const items = [...(newContent[section].items || [])];
        const updatedItem = { ...items[index] };
        if (typeof updatedItem[field as keyof ContentItem] === 'object') {
          (updatedItem[field as keyof ContentItem] as BilingualText)[subfield as keyof BilingualText] = value;
        }
        items[index] = updatedItem;
        newContent[section] = {
          ...newContent[section],
          items
        };
      }
    } else if (newContent[section]) {
      newContent[section] = {
        ...newContent[section],
        [field]: value
      };
    }

    setWebsiteContent(newContent);
  };

  const addPackage = (section: string) => {
    const newContent = { ...websiteContent } as WebsiteContent;
    
    if (!newContent[section].packages) {
      newContent[section].packages = [];
    }

    newContent[section].packages!.push({
      title: { en: "", ar: "" },
      description: { en: "", ar: "" },
      price: { en: "", ar: "" },
      image: "",
      link: ""
    });

    setWebsiteContent(newContent);
  };

  const removePackage = (section: string, index: number) => {
    const newContent = { ...websiteContent } as WebsiteContent;
    if (newContent[section].packages) {
      newContent[section].packages = newContent[section].packages.filter((_, i) => i !== index);
    }
    setWebsiteContent(newContent);
  };

  return (
    <div className="space-y-6">
      {Object.entries(websiteContent).map(([section, content]) => (
        <Card key={section} className="p-6">
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-tajawal mb-4">
              {isEnglish ? section.replace('_', ' ').toUpperCase() : section.replace('_', ' ').toUpperCase()}
            </h3>
            
            {content && content.title && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Title (English)" : "العنوان (بالإنجليزية)"}
                  </Label>
                  <Input
                    value={content.title.en}
                    onChange={(e) => updateSectionContent(section, 'title', { ...content.title, en: e.target.value })}
                    className="font-tajawal mt-2"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Title (Arabic)" : "العنوان (بالعربية)"}
                  </Label>
                  <Input
                    value={content.title.ar}
                    onChange={(e) => updateSectionContent(section, 'title', { ...content.title, ar: e.target.value })}
                    className="font-tajawal mt-2"
                  />
                </div>
              </div>
            )}

            {content && content.packages && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-bold font-tajawal">
                    {isEnglish ? "Deals & Packages" : "العروض والباقات"}
                  </h4>
                  <Button
                    variant="outline"
                    onClick={() => addPackage(section)}
                    className="font-tajawal"
                  >
                    <Plus className="w-4 h-4 ml-2" />
                    {isEnglish ? "Add Package" : "إضافة باقة"}
                  </Button>
                </div>
                {content.packages.map((pkg, index) => (
                  <Card key={index} className="p-4">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h5 className="font-bold font-tajawal">
                          {isEnglish ? `Package ${index + 1}` : `الباقة ${index + 1}`}
                        </h5>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => removePackage(section, index)}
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
                            value={pkg.title.en}
                            onChange={(e) => updateSectionContent(section, 'title', e.target.value, index, 'en')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Package Title (Arabic)" : "عنوان الباقة (بالعربية)"}
                          </Label>
                          <Input
                            value={pkg.title.ar}
                            onChange={(e) => updateSectionContent(section, 'title', e.target.value, index, 'ar')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Description (English)" : "الوصف (بالإنجليزية)"}
                          </Label>
                          <Textarea
                            value={pkg.description.en}
                            onChange={(e) => updateSectionContent(section, 'description', e.target.value, index, 'en')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Description (Arabic)" : "الوصف (بالعربية)"}
                          </Label>
                          <Textarea
                            value={pkg.description.ar}
                            onChange={(e) => updateSectionContent(section, 'description', e.target.value, index, 'ar')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Price (English)" : "السعر (بالإنجليزية)"}
                          </Label>
                          <Input
                            value={pkg.price.en}
                            onChange={(e) => updateSectionContent(section, 'price', e.target.value, index, 'en')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Price (Arabic)" : "السعر (بالعربية)"}
                          </Label>
                          <Input
                            value={pkg.price.ar}
                            onChange={(e) => updateSectionContent(section, 'price', e.target.value, index, 'ar')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "Image URL" : "رابط الصورة"}
                        </Label>
                        <div className="flex gap-2 items-center">
                          <Input
                            value={pkg.image}
                            onChange={(e) => updateSectionContent(section, 'image', e.target.value, index)}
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
                          onChange={(e) => updateSectionContent(section, 'link', e.target.value, index)}
                          className="font-tajawal mt-2"
                          placeholder="/example"
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {content && content.items && (
              <div className="space-y-4">
                <h4 className="text-lg font-bold font-tajawal">
                  {isEnglish ? "Services" : "الخدمات"}
                </h4>
                {content.items.map((item, index) => (
                  <Card key={index} className="p-4">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Service Title (English)" : "عنوان الخدمة (بالإنجليزية)"}
                          </Label>
                          <Input
                            value={item.title.en}
                            onChange={(e) => updateSectionContent(section, 'title', e.target.value, index, 'en')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Service Title (Arabic)" : "عنوان الخدمة (بالعربية)"}
                          </Label>
                          <Input
                            value={item.title.ar}
                            onChange={(e) => updateSectionContent(section, 'title', e.target.value, index, 'ar')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Description (English)" : "الوصف (بالإنجليزية)"}
                          </Label>
                          <Textarea
                            value={item.description.en}
                            onChange={(e) => updateSectionContent(section, 'description', e.target.value, index, 'en')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                        <div>
                          <Label className="font-tajawal">
                            {isEnglish ? "Description (Arabic)" : "الوصف (بالعربية)"}
                          </Label>
                          <Textarea
                            value={item.description.ar}
                            onChange={(e) => updateSectionContent(section, 'description', e.target.value, index, 'ar')}
                            className="font-tajawal mt-2"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "Link" : "الرابط"}
                        </Label>
                        <Input
                          value={item.link}
                          onChange={(e) => updateSectionContent(section, 'link', e.target.value, index)}
                          className="font-tajawal mt-2"
                          placeholder="/example"
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            <Button 
              onClick={() => handleSaveContent(section)}
              className="font-tajawal"
            >
              <Save className="w-4 h-4 ml-2" />
              {isEnglish ? `Save ${section.replace('_', ' ')}` : `حفظ ${section.replace('_', ' ')}`}
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
