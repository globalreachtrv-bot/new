
import { useState, useContext } from "react";
import { Card } from "@/components/ui/card";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { SocialMediaLink, JsonSocialMediaLink } from "@/types/admin";

export function SocialMediaEditor({ 
  links, 
  onLinksChange 
}: { 
  links: SocialMediaLink[], 
  onLinksChange: (updatedLinks: SocialMediaLink[]) => void 
}) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();
  const [localLinks, setLocalLinks] = useState<SocialMediaLink[]>(links || []);

  const addLink = () => {
    setLocalLinks([...localLinks, { name: "", url: "", icon: "" }]);
  };

  const removeLink = (index: number) => {
    const updatedLinks = localLinks.filter((_, i) => i !== index);
    setLocalLinks(updatedLinks);
  };

  const updateLink = (index: number, field: keyof SocialMediaLink, value: string) => {
    const updatedLinks = [...localLinks];
    updatedLinks[index] = { ...updatedLinks[index], [field]: value };
    setLocalLinks(updatedLinks);
  };

  const saveChanges = async () => {
    try {
      // Create JSON-compatible version of links
      const jsonLinks: JsonSocialMediaLink[] = localLinks.map(link => ({
        name: link.name,
        url: link.url,
        icon: link.icon
      }));

      // Update social media links in Supabase
      const { error } = await supabase
        .from('website_content')
        .update({ content: { links: jsonLinks } })
        .eq('section', 'social_media');

      if (error) throw error;

      // Update state in parent component
      onLinksChange(localLinks);

      toast({
        title: isEnglish ? "Success" : "تم بنجاح",
        description: isEnglish 
          ? "Social media links have been updated successfully" 
          : "تم تحديث روابط وسائل التواصل الاجتماعي بنجاح"
      });
    } catch (error) {
      console.error('Error saving social media links:', error);
      
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update social media links" 
          : "فشل تحديث روابط وسائل التواصل الاجتماعي",
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-tajawal mb-4">
          {isEnglish ? "Social Media Links" : "روابط وسائل التواصل الاجتماعي"}
        </h2>

        {localLinks.map((link, index) => (
          <div key={index} className="space-y-4 border-b border-gray-200 pb-4 mb-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold font-tajawal">
                {isEnglish ? `Link ${index + 1}` : `الرابط ${index + 1}`}
              </h3>
              <Button
                variant="destructive"
                size="icon"
                onClick={() => removeLink(index)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            
            <div>
              <Label className="font-tajawal">
                {isEnglish ? "Name" : "الاسم"}
              </Label>
              <Input
                value={link.name}
                onChange={(e) => updateLink(index, 'name', e.target.value)}
                className="font-tajawal mt-2"
                placeholder="Facebook"
              />
            </div>
            
            <div>
              <Label className="font-tajawal">
                {isEnglish ? "URL" : "الرابط"}
              </Label>
              <Input
                value={link.url}
                onChange={(e) => updateLink(index, 'url', e.target.value)}
                className="font-tajawal mt-2"
                placeholder="https://facebook.com/yourpage"
              />
            </div>
            
            <div>
              <Label className="font-tajawal">
                {isEnglish ? "Icon (Lucide icon name)" : "الأيقونة (اسم أيقونة Lucide)"}
              </Label>
              <Input
                value={link.icon}
                onChange={(e) => updateLink(index, 'icon', e.target.value)}
                className="font-tajawal mt-2"
                placeholder="Facebook"
              />
            </div>
          </div>
        ))}

        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={addLink}
            className="font-tajawal"
          >
            <Plus className="w-4 h-4 ml-2" />
            {isEnglish ? "Add Link" : "إضافة رابط"}
          </Button>
          
          <Button 
            onClick={saveChanges}
            className="font-tajawal"
          >
            <Save className="w-4 h-4 ml-2" />
            {isEnglish ? "Save Changes" : "حفظ التغييرات"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
