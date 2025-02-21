
import { useState, useContext } from "react";
import { LanguageContext } from "@/App";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { NewsItem } from "./types";

interface NewsSectionProps {
  newsItems: NewsItem[];
  setNewsItems: (items: NewsItem[]) => void;
}

export const NewsSection = ({ newsItems, setNewsItems }: NewsSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [newsAr, setNewsAr] = useState("");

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
        textAr: newsAr
      };

      setNewsItems([...newsItems, newItem]);
      setNewsAr("");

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
    setNewsItems(newsItems.filter(item => item.id !== id));
    toast.success(
      isEnglish 
        ? "News item deleted successfully" 
        : "تم حذف الخبر بنجاح"
    );
  };

  return (
    <Card className="p-6">
      <div className="space-y-4 border-t pt-8">
        <h3 className="text-xl font-semibold font-tajawal">
          {isEnglish ? "News Ticker" : "شريط الأخبار"}
        </h3>
        <div className="space-y-4">
          <div>
            <Label className="font-tajawal">
              {isEnglish ? "News Item" : "الخبر"}
            </Label>
            <div className="flex gap-2">
              <Input 
                className="mt-1" 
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
                  <span className="font-tajawal">{item.textAr}</span>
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
