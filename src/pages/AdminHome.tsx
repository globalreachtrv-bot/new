import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Plus, Save, Trash2, ArrowUp, ArrowDown, ImagePlus, Loader2 } from "lucide-react";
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

interface ContentSection {
  title: {
    en: string;
    ar: string;
  };
  packages?: Array<{
    title: {
      en: string;
      ar: string;
    };
    description: {
      en: string;
      ar: string;
    };
    price?: {
      en: string;
      ar: string;
    };
    image: string;
    link: string;
  }>;
  items?: Array<{
    title: {
      en: string;
      ar: string;
    };
    description: {
      en: string;
      ar: string;
    };
    link: string;
  }>;
}

interface WebsiteContent {
  [key: string]: ContentSection;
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

  const [loading, setLoading] = useState(true);
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>({});

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      await Promise.all([
        fetchCurrentNews(),
        fetchMenuItems(),
        fetchHeaderSettings(),
        fetchWebsiteContent()
      ]);
      setLoading(false);
    };

    fetchAllData();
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

  const fetchWebsiteContent = async () => {
    const { data, error } = await supabase
      .from('website_content')
      .select('*');

    if (error) {
      console.error('Error fetching website content:', error);
      return;
    }

    if (data) {
      const contentMap: WebsiteContent = {};
      data.forEach(item => {
        contentMap[item.section] = item.content as ContentSection;
      });
      setWebsiteContent(contentMap);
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

  const handleSaveContent = async (section: string) => {
    const { error } = await supabase
      .from('website_content')
      .update({ 
        content: websiteContent[section],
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

    // Log the update
    await supabase
      .from('content_updates')
      .insert({
        section,
        changes: websiteContent[section] as any,
        updated_at: new Date().toISOString()
      });

    toast({
      title: isEnglish ? "Success" : "تم بنجاح",
      description: isEnglish 
        ? `${section} content updated successfully`
        : `تم تحديث محتوى ${section} بنجاح`
    });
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

  const updateSectionContent = (
    section: string,
    field: string,
    value: any,
    index?: number,
    subfield?: string
  ) => {
    setWebsiteContent(prev => {
      const updated = { ...prev };
      if (index !== undefined && subfield) {
        if (updated[section].packages) {
          updated[section].packages![index] = {
            ...updated[section].packages![index],
            [field]: {
              ...updated[section].packages![index][field],
              [subfield]: value
            }
          };
        } else if (updated[section].items) {
          updated[section].items![index] = {
            ...updated[section].items![index],
            [field]: {
              ...updated[section].items![index][field],
              [subfield]: value
            }
          };
        }
      } else {
        updated[section] = {
          ...updated[section],
          [field]: value
        };
      }
      return updated;
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="text-lg font-tajawal">
            {isEnglish ? "Loading..." : "جاري التحميل..."}
          </p>
        </div>
      </div>
    );
  }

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
            <TabsTrigger value="content">
              {isEnglish ? "Homepage Content" : "محتوى الصفحة الرئيسية"}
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

          <TabsContent value="content">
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
                        <h4 className="text-lg font-bold font-tajawal">
                          {isEnglish ? "Packages" : "الباقات"}
                        </h4>
                        {content.packages.map((pkg, index) => (
                          <Card key={index} className="p-4">
                            <div className="space-y-4">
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

                              {pkg.price && (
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
                              )}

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
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminHome;
