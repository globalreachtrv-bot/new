
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Plus, Save, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface MenuItem {
  id: string;
  name_en: string;
  name_ar: string;
  link: string;
  order_index: number;
}

interface HeaderSettings {
  id: string;
  company_name_en: string;
  company_name_ar: string;
  logo_url: string;
}

const AdminHome = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // حالة القائمة
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  
  // حالة إعدادات الهيدر
  const [headerSettings, setHeaderSettings] = useState<HeaderSettings | null>(null);
  const [newLogo, setNewLogo] = useState<File | null>(null);
  
  // حالة News
  const [newsItems, setNewsItems] = useState<string[]>([""]);

  useEffect(() => {
    fetchCurrentNews();
    fetchMenuItems();
    fetchHeaderSettings();
  }, [isEnglish]);

  const fetchMenuItems = async () => {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching menu items:', error);
      return;
    }

    if (data) {
      setMenuItems(data);
    }
  };

  const fetchHeaderSettings = async () => {
    const { data, error } = await supabase
      .from('header_settings')
      .select('*')
      .single();

    if (error) {
      console.error('Error fetching header settings:', error);
      return;
    }

    if (data) {
      setHeaderSettings(data);
    }
  };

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

  const handleSaveMenu = async () => {
    const { error } = await supabase
      .from('menu_items')
      .upsert(menuItems);

    if (error) {
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update menu items"
          : "فشل تحديث عناصر القائمة",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: isEnglish ? "Success" : "تم بنجاح",
      description: isEnglish 
        ? "Menu items updated successfully"
        : "تم تحديث عناصر القائمة بنجاح"
    });
  };

  const handleSaveHeaderSettings = async () => {
    if (!headerSettings) return;

    const { error } = await supabase
      .from('header_settings')
      .upsert({
        id: headerSettings.id,
        company_name_en: headerSettings.company_name_en,
        company_name_ar: headerSettings.company_name_ar,
        logo_url: headerSettings.logo_url
      });

    if (error) {
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update header settings"
          : "فشل تحديث إعدادات الهيدر",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: isEnglish ? "Success" : "تم بنجاح",
      description: isEnglish 
        ? "Header settings updated successfully"
        : "تم تحديث إعدادات الهيدر بنجاح"
    });
  };

  const handleSaveNews = async () => {
    try {
      await supabase
        .from('news_items')
        .delete()
        .eq('is_english', isEnglish);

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

  const addMenuItem = () => {
    const newIndex = menuItems.length > 0 
      ? Math.max(...menuItems.map(item => item.order_index)) + 1 
      : 1;
    
    setMenuItems([...menuItems, {
      id: crypto.randomUUID(),
      name_en: "",
      name_ar: "",
      link: "",
      order_index: newIndex
    }]);
  };

  const updateMenuItem = (id: string, field: keyof MenuItem, value: string | number) => {
    setMenuItems(menuItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const removeMenuItem = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const moveMenuItem = (id: string, direction: 'up' | 'down') => {
    const index = menuItems.findIndex(item => item.id === id);
    if (
      (direction === 'up' && index === 0) || 
      (direction === 'down' && index === menuItems.length - 1)
    ) return;

    const newItems = [...menuItems];
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    
    // Swap order_index values
    const tempOrder = newItems[index].order_index;
    newItems[index].order_index = newItems[swapIndex].order_index;
    newItems[swapIndex].order_index = tempOrder;
    
    // Swap positions in array
    [newItems[index], newItems[swapIndex]] = [newItems[swapIndex], newItems[index]];
    
    setMenuItems(newItems);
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
            {isEnglish ? "Website Settings" : "إعدادات الموقع"}
          </h1>
        </div>

        <Tabs defaultValue="menu" className="space-y-4">
          <TabsList className="font-tajawal">
            <TabsTrigger value="menu">
              {isEnglish ? "Menu Settings" : "إعدادات القائمة"}
            </TabsTrigger>
            <TabsTrigger value="header">
              {isEnglish ? "Company Settings" : "إعدادات الشركة"}
            </TabsTrigger>
            <TabsTrigger value="news">
              {isEnglish ? "News Ticker" : "شريط الأخبار"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="menu">
            <Card className="p-6">
              <div className="space-y-4">
                {menuItems.map((item, index) => (
                  <div key={item.id} className="space-y-4 p-4 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg font-tajawal">
                        {isEnglish ? `Menu Item ${index + 1}` : `عنصر القائمة ${index + 1}`}
                      </h3>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => moveMenuItem(item.id, 'up')}
                          disabled={index === 0}
                        >
                          <ArrowUp className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => moveMenuItem(item.id, 'down')}
                          disabled={index === menuItems.length - 1}
                        >
                          <ArrowDown className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => removeMenuItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "English Name" : "الاسم بالإنجليزية"}
                        </Label>
                        <Input
                          value={item.name_en}
                          onChange={(e) => updateMenuItem(item.id, 'name_en', e.target.value)}
                          className="font-tajawal mt-2"
                        />
                      </div>
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "Arabic Name" : "الاسم بالعربية"}
                        </Label>
                        <Input
                          value={item.name_ar}
                          onChange={(e) => updateMenuItem(item.id, 'name_ar', e.target.value)}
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
                        onChange={(e) => updateMenuItem(item.id, 'link', e.target.value)}
                        className="font-tajawal mt-2"
                        placeholder="/example"
                      />
                    </div>
                  </div>
                ))}
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={addMenuItem}
                    className="font-tajawal"
                  >
                    <Plus className="w-4 h-4 ml-2" />
                    {isEnglish ? "Add Menu Item" : "إضافة عنصر قائمة"}
                  </Button>
                  <Button 
                    onClick={handleSaveMenu}
                    className="font-tajawal"
                  >
                    <Save className="w-4 h-4 ml-2" />
                    {isEnglish ? "Save Menu" : "حفظ القائمة"}
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="header">
            <Card className="p-6">
              <div className="space-y-4">
                {headerSettings && (
                  <>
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
                        <img 
                          src={headerSettings.logo_url} 
                          alt="Company Logo"
                          className="h-20 w-auto mb-4"
                        />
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
                  </>
                )}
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
