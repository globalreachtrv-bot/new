
import { useContext, useEffect } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Save, Trash2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

export function NewsSettings({
  newsItems,
  setNewsItems,
}: {
  newsItems: string[];
  setNewsItems: (items: string[]) => void;
}) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();

  const handleSaveNews = async () => {
    try {
      // Delete existing news for the current language
      await supabase
        .from('news_items')
        .delete()
        .eq('is_english', isEnglish);

      // Only insert non-empty news items
      const newsToInsert = newsItems
        .filter(item => item.trim() !== '')
        .map(content => ({
          content,
          is_english: isEnglish
        }));

      if (newsToInsert.length > 0) {
        const { error } = await supabase
          .from('news_items')
          .insert(newsToInsert);

        if (error) throw error;
      }

      toast({
        title: isEnglish ? "Success" : "تم بنجاح",
        description: isEnglish 
          ? "News ticker has been updated successfully"
          : "تم تحديث شريط الأخبار بنجاح"
      });
    } catch (error) {
      console.error('Error saving news:', error);
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update news ticker"
          : "فشل تحديث شريط الأخبار",
        variant: "destructive"
      });
    }
  };

  const addNewsItem = () => {
    setNewsItems([...newsItems, ""]);
  };

  const removeNewsItem = (index: number) => {
    const newItems = newsItems.filter((_, i) => i !== index);
    setNewsItems(newItems);
  };

  const updateNewsItem = (index: number, value: string) => {
    const newItems = [...newsItems];
    newItems[index] = value;
    setNewsItems(newItems);
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-tajawal mb-6">
          {isEnglish ? "News Ticker Settings" : "إعدادات شريط الأخبار"}
        </h2>

        {newsItems.map((item, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={item}
              onChange={(e) => updateNewsItem(index, e.target.value)}
              className="font-tajawal"
              placeholder={isEnglish ? "Enter news content..." : "أدخل محتوى الخبر..."}
              dir={isEnglish ? "ltr" : "rtl"}
            />
            <Button
              variant="destructive"
              size="icon"
              onClick={() => removeNewsItem(index)}
              title={isEnglish ? "Delete news" : "حذف الخبر"}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={addNewsItem}
            className="font-tajawal"
          >
            <Plus className="w-4 h-4 ml-2" />
            {isEnglish ? "Add News Item" : "إضافة خبر"}
          </Button>
          
          <Button 
            onClick={handleSaveNews}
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
