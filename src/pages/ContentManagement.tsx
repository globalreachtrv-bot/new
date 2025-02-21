import { useContext, useState } from "react";
import { LanguageContext } from "@/App";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { DirectionProvider } from "@radix-ui/react-direction";

interface NewsItem {
  id: string;
  textEn: string;
  textAr: string;
}

const ContentManagement = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [newsEn, setNewsEn] = useState("");
  const [newsAr, setNewsAr] = useState("");
  const [newsItems, setNewsItems] = useState<NewsItem[]>([
    {
      id: "1",
      textEn: "Spain VIP Appointments Available",
      textAr: "متوفر مواعيد VIP لتأشيرة إسبانيا"
    }
  ]);

  const handleHeroUpdate = async (data: any) => {
    toast.success(
      isEnglish 
        ? "Home page updated successfully" 
        : "تم تحديث الصفحة الرئيسية بنجاح"
    );
  };

  const handleOffersUpdate = async (data: any) => {
    toast.success(
      isEnglish 
        ? "Offers updated successfully" 
        : "تم تحديث العروض بنجاح"
    );
  };

  const handleAddNews = async () => {
    if (!newsEn || !newsAr) {
      toast.error(
        isEnglish 
          ? "Please enter both English and Arabic news text" 
          : "الرجاء إدخال نص الخبر باللغتين العربية والإنجليزية"
      );
      return;
    }

    try {
      // Add to database (you'll need to implement this)
      const newItem: NewsItem = {
        id: Date.now().toString(),
        textEn: newsEn,
        textAr: newsAr
      };

      setNewsItems([...newsItems, newItem]);
      setNewsEn("");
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
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary font-tajawal mb-4">
            {isEnglish ? "Content Management" : "إدارة المحتوى"}
          </h1>
          <p className="text-gray-600 font-tajawal">
            {isEnglish 
              ? "Update website content and manage all sections" 
              : "تحديث محتوى الموقع وإدارة جميع الأقسام"}
          </p>
        </div>

        <DirectionProvider dir={isEnglish ? "ltr" : "rtl"}>
          <Tabs defaultValue="hero" className="space-y-4">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 lg:grid-cols-6 h-auto">
              <TabsTrigger value="hero" className="font-tajawal">
                {isEnglish ? "Home Page" : "الصفحة الرئيسية"}
              </TabsTrigger>
              <TabsTrigger value="offers" className="font-tajawal">
                {isEnglish ? "Special Offers" : "العروض المميزة"}
              </TabsTrigger>
              <TabsTrigger value="hotels" className="font-tajawal">
                {isEnglish ? "Hotels" : "الفنادق"}
              </TabsTrigger>
              <TabsTrigger value="packages" className="font-tajawal">
                {isEnglish ? "Travel Packages" : "الباقات السياحية"}
              </TabsTrigger>
              <TabsTrigger value="visas" className="font-tajawal">
                {isEnglish ? "Visa Services" : "خدمات التأشيرات"}
              </TabsTrigger>
              <TabsTrigger value="contact" className="font-tajawal">
                {isEnglish ? "Contact Info" : "معلومات التواصل"}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="hero">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Update Home Page" : "تحديث الصفحة الرئيسية"}
                </h2>
                <div className="space-y-8">
                  {/* Main Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold font-tajawal">
                      {isEnglish ? "Main Content" : "المحتوى الرئيسي"}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "English Title" : "العنوان بالإنجليزية"}
                        </Label>
                        <Input className="mt-1" />
                      </div>
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "Arabic Title" : "العنوان بالعربية"}
                        </Label>
                        <Input className="mt-1" />
                      </div>
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "English Subtitle" : "العنوان الفرعي بالإنجليزية"}
                        </Label>
                        <Textarea className="mt-1" />
                      </div>
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "Arabic Subtitle" : "العنوان الفرعي بالعربية"}
                        </Label>
                        <Textarea className="mt-1" />
                      </div>
                    </div>
                  </div>

                  {/* News Ticker Section */}
                  <div className="space-y-4 border-t pt-8">
                    <h3 className="text-xl font-semibold font-tajawal">
                      {isEnglish ? "News Ticker" : "شريط الأخبار"}
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "English News Item" : "الخبر بالإنجليزية"}
                        </Label>
                        <div className="flex gap-2">
                          <Input 
                            className="mt-1" 
                            placeholder={isEnglish ? "Enter news item" : "أدخل الخبر"}
                            value={newsEn}
                            onChange={(e) => setNewsEn(e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <Label className="font-tajawal">
                          {isEnglish ? "Arabic News Item" : "الخبر بالعربية"}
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

                      {/* Current News Items */}
                      <div className="mt-4 space-y-2">
                        <Label className="font-tajawal">
                          {isEnglish ? "Current News Items" : "الأخبار الحالية"}
                        </Label>
                        <div className="space-y-2">
                          {newsItems.map((item) => (
                            <div key={item.id} className="space-y-2">
                              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                                <span className="font-tajawal">{item.textEn}</span>
                                <div className="flex gap-2">
                                  <Button variant="destructive" size="sm" className="font-tajawal"
                                    onClick={() => handleDeleteNews(item.id)}>
                                    {isEnglish ? "Delete" : "حذف"}
                                  </Button>
                                </div>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                                <span className="font-tajawal">{item.textAr}</span>
                                <div className="flex gap-2">
                                  <Button variant="destructive" size="sm" className="font-tajawal"
                                    onClick={() => handleDeleteNews(item.id)}>
                                    {isEnglish ? "Delete" : "حذف"}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Update Button */}
                  <Button 
                    className="w-full md:w-auto font-tajawal"
                    onClick={() => handleHeroUpdate({})}
                  >
                    {isEnglish ? "Update Home Page" : "تحديث الصفحة الرئيسية"}
                  </Button>
                </div>
              </Card>
            </TabsContent>

            {/* Special Offers Content */}
            <TabsContent value="offers">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Manage Special Offers" : "إدارة العروض المميزة"}
                </h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="font-tajawal">
                        {isEnglish ? "Offer Title" : "عنوان العرض"}
                      </Label>
                      <Input className="mt-1" />
                    </div>
                    <div>
                      <Label className="font-tajawal">
                        {isEnglish ? "Price" : "السعر"}
                      </Label>
                      <Input className="mt-1" type="number" />
                    </div>
                    <div>
                      <Label className="font-tajawal">
                        {isEnglish ? "Description" : "الوصف"}
                      </Label>
                      <Textarea className="mt-1" />
                    </div>
                    <div>
                      <Label className="font-tajawal">
                        {isEnglish ? "Image URL" : "رابط الصورة"}
                      </Label>
                      <Input className="mt-1" type="url" />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button 
                      className="font-tajawal"
                      onClick={() => handleOffersUpdate({})}
                    >
                      {isEnglish ? "Add New Offer" : "إضافة عرض جديد"}
                    </Button>
                    <Button 
                      variant="outline"
                      className="font-tajawal"
                    >
                      {isEnglish ? "Update Existing Offers" : "تحديث العروض الحالية"}
                    </Button>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Similar sections for Hotels, Packages, Visas, and Contact Info */}
            <TabsContent value="hotels">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Manage Hotels" : "إدارة الفنادق"}
                </h2>
                {/* Add hotel management form here */}
              </Card>
            </TabsContent>

            <TabsContent value="packages">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Manage Travel Packages" : "إدارة الباقات السياحية"}
                </h2>
                {/* Add packages management form here */}
              </Card>
            </TabsContent>

            <TabsContent value="visas">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Manage Visa Services" : "إدارة خدمات التأشيرات"}
                </h2>
                {/* Add visa services management form here */}
              </Card>
            </TabsContent>

            <TabsContent value="contact">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 font-tajawal">
                  {isEnglish ? "Update Contact Information" : "تحديث معلومات التواصل"}
                </h2>
                {/* Add contact information management form here */}
              </Card>
            </TabsContent>
          </Tabs>
        </DirectionProvider>
      </div>
    </div>
  );
};

export default ContentManagement;
