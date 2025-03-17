
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink } from "@/types/admin";

interface ExternalLinksSettingsProps {
  links: ExternalLink[];
  setLinks: (links: ExternalLink[]) => void;
  refreshData?: () => Promise<void>;
}

export function ExternalLinksSettings({ links, setLinks, refreshData }: ExternalLinksSettingsProps) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();

  const handleSaveLinks = async () => {
    for (const link of links) {
      const { error } = await supabase
        .from('external_links')
        .upsert({ 
          id: link.id,
          key: link.key,
          url: link.url,
          updated_at: new Date().toISOString()
        });

      if (error) {
        toast({
          title: isEnglish ? "Error" : "خطأ",
          description: isEnglish 
            ? `Failed to update ${link.key} link`
            : `فشل تحديث رابط ${link.key}`,
          variant: "destructive"
        });
        return;
      }
    }

    toast({
      title: isEnglish ? "Success" : "تم بنجاح",
      description: isEnglish 
        ? "External links updated successfully"
        : "تم تحديث الروابط الخارجية بنجاح"
    });
    
    if (refreshData) {
      refreshData();
    }
  };

  const updateLink = (id: string, field: keyof ExternalLink, value: string) => {
    setLinks(links.map(link => 
      link.id === id ? { ...link, [field]: value } : link
    ));
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-tajawal mb-6">
          {isEnglish ? "External Links" : "الروابط الخارجية"}
        </h2>
        
        {links.map((link) => (
          <div key={link.id} className="space-y-4 p-4 border rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "Key" : "المفتاح"}
                </Label>
                <Input
                  value={link.key}
                  onChange={(e) => updateLink(link.id, 'key', e.target.value)}
                  className="font-tajawal mt-2"
                  readOnly
                />
              </div>
              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "URL" : "الرابط"}
                </Label>
                <Input
                  value={link.url}
                  onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                  className="font-tajawal mt-2"
                />
              </div>
            </div>
          </div>
        ))}
        
        <Button 
          onClick={handleSaveLinks}
          className="font-tajawal"
        >
          {isEnglish ? "Save Links" : "حفظ الروابط"}
        </Button>
      </div>
    </Card>
  );
}
