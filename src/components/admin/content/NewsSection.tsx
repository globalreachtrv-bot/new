
import { useState, useContext, useEffect } from "react";
import { LanguageContext } from "@/App";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { NewsItem, NewsSectionProps, NewsTickerContent } from "./types";
import { supabase } from "@/integrations/supabase/client";
import { Eye, EyeOff } from "lucide-react";

const fontOptions = [
  { value: 'tajawal', label: { en: 'Tajawal', ar: 'طجوال' } },
  { value: 'cairo', label: { en: 'Cairo', ar: 'القاهرة' } },
  { value: 'readex', label: { en: 'Readex Pro', ar: 'ريدكس برو' } }
];

export const NewsSection: React.FC<NewsSectionProps> = ({ 
  isEnglish, 
  newsItems, 
  setNewsItems 
}) => {
  const [newsAr, setNewsAr] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [selectedFont, setSelectedFont] = useState("tajawal");
  
  useEffect(() => {
    loadNewsTickerState();
  }, []);

  const loadNewsTickerState = async () => {
    try {
      const { data, error } = await supabase
        .from('website_content')
        .select('content')
        .eq('section', 'news_ticker_visibility')
        .maybeSingle();

      if (error) {
        if (error.code === 'PGRST116') {
          const initialContent: NewsTickerContent = { 
            isVisible: true,
            fontFamily: 'tajawal'
          };
          await supabase
            .from('website_content')
            .insert({
              section: 'news_ticker_visibility',
              content: initialContent
            });
        } else {
          throw error;
        }
      } else if (data) {
        const content = data.content as NewsTickerContent;
        setIsVisible(content.isVisible);
        if (content.fontFamily) {
          setSelectedFont(content.fontFamily);
        }
      }
    } catch (error) {
      console.error('Error loading news ticker state:', error);
    }
  };

  const toggleVisibility = async () => {
    try {
      const newVisibility = !isVisible;
      const content: NewsTickerContent = { 
        isVisible: newVisibility,
        fontFamily: selectedFont
      };
      
      const { error } = await supabase
        .from('website_content')
        .update({ 
          content: content,
          last_updated: new Date().toISOString()
        })
        .eq('section', 'news_ticker_visibility');

      if (error) throw error;

      setIsVisible(newVisibility);
      toast.success(
        isEnglish 
          ? `News ticker ${newVisibility ? 'shown' : 'hidden'} successfully`
          : `تم ${newVisibility ? 'إظهار' : 'إخفاء'} شريط الأخبار بنجاح`
      );
    } catch (error) {
      console.error('Error updating visibility:', error);
      toast.error(
        isEnglish 
          ? "Failed to update news ticker visibility"
          : "فشل في تحديث حالة شريط الأخبار"
      );
    }
  };

  const handleFontChange = async (value: string) => {
    setSelectedFont(value);
    try {
      const content: NewsTickerContent = { 
        isVisible,
        fontFamily: value
      };
      
      const { error } = await supabase
        .from('website_content')
        .update({ 
          content: content,
          last_updated: new Date().toISOString()
        })
        .eq('section', 'news_ticker_visibility');

      if (error) throw error;

      toast.success(
        isEnglish 
          ? "Font updated successfully"
          : "تم تحديث نوع الخط بنجاح"
      );
    } catch (error) {
      console.error('Error updating font:', error);
      toast.error(
        isEnglish 
          ? "Failed to update font"
          : "فشل في تحديث نوع الخط"
      );
    }
  };

  const handleAddNews = async () => {
    if (!newsAr) {
      toast.error(
        isEnglish 
          ? "Please enter the news text" 
          : "الرجاء إدخال نص الخبر"
      );
      return;
    }

    try {
      const newItem: NewsItem = {
        id: Date.now().toString(),
        textEn: "",
        textAr: newsAr,
        fontFamily: selectedFont
      };

      const updatedItems = [...newsItems, newItem];
      setNewsItems(updatedItems);
      setNewsAr("");
      localStorage.setItem('newsItems', JSON.stringify(updatedItems));

      toast.success(
        isEnglish 
          ? "News item added successfully" 
          : "تم إضافة الخبر بنجاح"
      );
    } catch (error) {
      toast.error(
        isEnglish 
          ? "Error adding news item" 
          : "حدث خطأ أثناء إضافة الخبر"
      );
    }
  };

  const handleDeleteNews = (id: string) => {
    const updatedItems = newsItems.filter(item => item.id !== id);
    setNewsItems(updatedItems);
    localStorage.setItem('newsItems', JSON.stringify(updatedItems));
    toast.success(
      isEnglish 
        ? "News item deleted successfully" 
        : "تم حذف الخبر بنجاح"
    );
  };

  return (
    <Card className="p-6">
      <div className="space-y-4 border-t pt-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold font-tajawal">
            {isEnglish ? "News Ticker" : "شريط الأخبار"}
          </h3>
          <div className="flex items-center gap-4">
            <Select value={selectedFont} onValueChange={handleFontChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={isEnglish ? "Select font" : "اختر نوع الخط"} />
              </SelectTrigger>
              <SelectContent>
                {fontOptions.map((font) => (
                  <SelectItem key={font.value} value={font.value}>
                    {isEnglish ? font.label.en : font.label.ar}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleVisibility}
              className="font-tajawal"
            >
              {isVisible ? (
                <>
                  <EyeOff className="w-4 h-4 ml-2" />
                  {isEnglish ? "Hide Ticker" : "إخفاء الشريط"}
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 ml-2" />
                  {isEnglish ? "Show Ticker" : "إظهار الشريط"}
                </>
              )}
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <Label className="font-tajawal">
              {isEnglish ? "News Item" : "الخبر"}
            </Label>
            <div className="flex gap-2">
              <Input 
                className={`mt-1 font-${selectedFont}`}
                placeholder={isEnglish ? "Enter news item" : "أدخل الخبر"}
                value={newsAr}
                onChange={(e) => setNewsAr(e.target.value)}
              />
            </div>
          </div>
          
          <Button 
            variant="secondary" 
            className="w-full font-tajawal"
            onClick={handleAddNews}
          >
            {isEnglish ? "Add News Item" : "إضافة الخبر"}
          </Button>

          <div className="mt-4 space-y-2">
            <Label className="font-tajawal">
              {isEnglish ? "Current News Items" : "الأخبار الحالية"}
            </Label>
            <div className="space-y-2">
              {newsItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <span className={`font-${item.fontFamily || selectedFont}`}>
                    {item.textAr}
                  </span>
                  <div className="flex gap-2">
                    <Button 
                      variant="destructive" 
                      size="sm" 
                      className="font-tajawal"
                      onClick={() => handleDeleteNews(item.id)}
                    >
                      {isEnglish ? "Delete" : "حذف"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
