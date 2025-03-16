
import { useState, useContext } from "react";
import { Card } from "@/components/ui/card";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Save, Trash2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { SocialMediaLink } from "@/types/admin";
import { Json } from "@/integrations/supabase/types";

interface SocialMediaEditorProps {
  links: SocialMediaLink[];
  onLinksChange: (links: SocialMediaLink[]) => void;
}

export function SocialMediaEditor({ links, onLinksChange }: SocialMediaEditorProps) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();
  const [localLinks, setLocalLinks] = useState<SocialMediaLink[]>(links);
  
  const handleAddLink = () => {
    const newLink: SocialMediaLink = {
      platform: "",
      url: "",
      icon: ""
    };
    setLocalLinks([...localLinks, newLink]);
  };
  
  const handleRemoveLink = (index: number) => {
    const updatedLinks = localLinks.filter((_, i) => i !== index);
    setLocalLinks(updatedLinks);
  };
  
  const handleUpdateLink = (index: number, field: keyof SocialMediaLink, value: string) => {
    const updatedLinks = [...localLinks];
    updatedLinks[index] = { ...updatedLinks[index], [field]: value };
    setLocalLinks(updatedLinks);
  };
  
  const handleSaveLinks = async () => {
    try {
      // Convert to plain JavaScript object for Supabase
      const jsonLinks = localLinks.map(link => ({
        platform: link.platform,
        url: link.url,
        icon: link.icon
      }));
      
      // Update content in Supabase
      const { error } = await supabase
        .from('website_content')
        .update({ 
          content: { links: jsonLinks } as Json 
        })
        .eq('section', 'social_media');

      if (error) throw error;

      // Update parent component state
      onLinksChange(localLinks);

      toast({
        title: isEnglish ? "Success" : "تم بنجاح",
        description: isEnglish 
          ? "Social media links updated successfully" 
          : "تم تحديث روابط التواصل الاجتماعي بنجاح"
      });
    } catch (error) {
      console.error('Error saving social media links:', error);
      
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update social media links" 
          : "فشل تحديث روابط التواصل الاجتماعي",
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-tajawal mb-4">
          {isEnglish ? "Social Media Links" : "روابط التواصل الاجتماعي"}
        </h2>
        
        {localLinks.map((link, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg">
            <div>
              <Label className="font-tajawal">
                {isEnglish ? "Platform" : "المنصة"}
              </Label>
              <Input
                value={link.platform}
                onChange={(e) => handleUpdateLink(index, 'platform', e.target.value)}
                className="font-tajawal mt-2"
                placeholder={isEnglish ? "e.g. Facebook" : "مثال: فيسبوك"}
              />
            </div>
            <div>
              <Label className="font-tajawal">
                {isEnglish ? "URL" : "الرابط"}
              </Label>
              <Input
                value={link.url}
                onChange={(e) => handleUpdateLink(index, 'url', e.target.value)}
                className="font-tajawal mt-2"
                placeholder="https://..."
              />
            </div>
            <div className="flex flex-col">
              <Label className="font-tajawal">
                {isEnglish ? "Icon Name" : "اسم الأيقونة"}
              </Label>
              <div className="flex mt-2 gap-2">
                <Input
                  value={link.icon}
                  onChange={(e) => handleUpdateLink(index, 'icon', e.target.value)}
                  className="font-tajawal flex-1"
                  placeholder={isEnglish ? "e.g. Facebook" : "مثال: فيسبوك"}
                />
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => handleRemoveLink(index)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleAddLink}
            className="font-tajawal"
          >
            <Plus className="w-4 h-4 ml-2" />
            {isEnglish ? "Add Link" : "إضافة رابط"}
          </Button>
          
          <Button 
            onClick={handleSaveLinks}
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
