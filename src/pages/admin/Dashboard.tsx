
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Globe, Package, Palette } from "lucide-react";

const Dashboard = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    siteName: "فرسان نجد للسياحة والسفر",
    siteDescription: "وكالة فرسان نجد للسياحة والسفر - خدمات سفر متكاملة"
  });

  const handleSaveSettings = () => {
    toast({
      title: "تم الحفظ",
      description: "تم حفظ التغييرات بنجاح"
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">لوحة التحكم</h1>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList>
            <TabsTrigger value="general" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              الإعدادات العامة
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              المحتوى
            </TabsTrigger>
            <TabsTrigger value="theme" className="flex items-center gap-2">
              <Palette className="w-4 h-4" />
              المظهر
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>الإعدادات العامة</CardTitle>
                <CardDescription>
                  تعديل المعلومات الأساسية للموقع
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">اسم الموقع</label>
                  <Input 
                    value={settings.siteName}
                    onChange={(e) => setSettings({
                      ...settings,
                      siteName: e.target.value
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">وصف الموقع</label>
                  <Input 
                    value={settings.siteDescription}
                    onChange={(e) => setSettings({
                      ...settings,
                      siteDescription: e.target.value
                    })}
                  />
                </div>
                <Button onClick={handleSaveSettings}>
                  حفظ التغييرات
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content">
            <Card>
              <CardHeader>
                <CardTitle>إدارة المحتوى</CardTitle>
                <CardDescription>
                  تعديل محتوى الصفحات والعروض
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>قريباً - سيتم إضافة إدارة المحتوى في التحديث القادم</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="theme">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات المظهر</CardTitle>
                <CardDescription>
                  تخصيص مظهر الموقع
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>قريباً - سيتم إضافة إعدادات المظهر في التحديث القادم</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
