
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Plus, Save, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

const AdminHome = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // حالة Header
  const [heroTitle, setHeroTitle] = useState("");
  const [heroSubtitle, setHeroSubtitle] = useState("");
  
  // حالة شريط الأخبار
  const [newsItems, setNewsItems] = useState<string[]>([""]);

  // جلب الأخبار الحالية عند تحميل الصفحة
  useEffect(() => {
    fetchCurrentNews();
  }, [isEnglish]);

  const fetchCurrentNews = async () => {
    const { data, error } = await supabase
      .from('news_items')
      .select('content')
      .eq('is_english', isEnglish)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching news:', error);
      return;
    }

    if (data && data.length > 0) {
      setNewsItems(data.map(item => item.content));
    }
  };
  
  const handleSaveHeader = () => {
    // هنا سيتم إضافة منطق حفظ التغييرات في Header
    toast({
      title: isEnglish ? "Changes Saved" : "تم حفظ التغييرات",
      description: isEnglish 
        ? "Header content has been updated successfully"
        : "تم تحديث محتوى الهيدر بنجاح",
    });
  };

  const handleSaveNews = async () => {
    try {
      // حذف جميع الأخبار القديمة باللغة الحالية
      await supabase
        .from('news_items')
        .delete()
        .eq('is_english', isEnglish);

      // إضافة الأخبار الجديدة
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
        title: isEnglish ? "News Updated" : "تم تحديث الأخبار",
        description: isEnglish 
          ? "News ticker content has been updated successfully"
          : "تم تحديث محتوى شريط الأخبار بنجاح",
      });
    } catch (error) {
      console.error('Error saving news:', error);
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update news ticker content"
          : "فشل تحديث محتوى شريط الأخبار",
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
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            onClick={() => navigate("/admin")}
            className="font-tajawal"
          >
            <ArrowLeft className="h-4 w-4 ml-2" />
            {isEnglish ? "Back to Dashboard" : "العودة للوحة التحكم"}
          </Button>
          <h1 className="text-3xl font-bold text-primary font-tajawal">
            {isEnglish ? "Homepage Management" : "إدارة الصفحة الرئيسية"}
          </h1>
        </div>

        <Tabs defaultValue="header" className="space-y-4">
          <TabsList className="font-tajawal">
            <TabsTrigger value="header">
              {isEnglish ? "Header Content" : "محتوى الهيدر"}
            </TabsTrigger>
            <TabsTrigger value="news">
              {isEnglish ? "News Ticker" : "شريط الأخبار"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="header">
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Main Title" : "العنوان الرئيسي"}
                  </Label>
                  <Input
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                    className="font-tajawal mt-2"
                    placeholder={isEnglish ? "Enter main title" : "أدخل العنوان الرئيسي"}
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Subtitle" : "العنوان الفرعي"}
                  </Label>
                  <Textarea
                    value={heroSubtitle}
                    onChange={(e) => setHeroSubtitle(e.target.value)}
                    className="font-tajawal mt-2"
                    placeholder={isEnglish ? "Enter subtitle" : "أدخل العنوان الفرعي"}
                  />
                </div>
                <Button onClick={handleSaveHeader} className="font-tajawal">
                  <Save className="w-4 h-4 ml-2" />
                  {isEnglish ? "Save Changes" : "حفظ التغييرات"}
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="news">
            <Card className="p-6">
              <div className="space-y-4">
                {newsItems.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={item}
                      onChange={(e) => updateNewsItem(index, e.target.value)}
                      className="font-tajawal"
                      placeholder={isEnglish ? "Enter news item" : "أدخل نص الخبر"}
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => removeNewsItem(index)}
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
                    {isEnglish ? "Save News" : "حفظ الأخبار"}
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminHome;
