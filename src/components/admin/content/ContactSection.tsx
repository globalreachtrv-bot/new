
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ContactContent, ContactSectionProps } from "./types";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { Json } from "@/integrations/supabase/types";

export const ContactSection: React.FC<ContactSectionProps> = ({ isEnglish }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [content, setContent] = useState<ContactContent>({
    en: {
      title: "Contact Us",
      subtitle: "We're here to help you plan your next trip",
      whatsapp: "+966500000000",
      email: "info@example.com",
      phone: "+966500000000",
      address: "Riyadh, Saudi Arabia"
    },
    ar: {
      title: "اتصل بنا",
      subtitle: "نحن هنا لمساعدتك في تخطيط رحلتك القادمة",
      whatsapp: "+966500000000",
      email: "info@example.com",
      phone: "+966500000000",
      address: "الرياض، المملكة العربية السعودية"
    }
  });

  useEffect(() => {
    loadContactContent();
  }, []);

  const loadContactContent = async () => {
    try {
      const { data, error } = await supabase
        .from('website_content')
        .select('content')
        .eq('section', 'contact')
        .maybeSingle();

      if (error) throw error;

      if (data?.content) {
        setContent((data.content as unknown) as ContactContent);
      }
    } catch (error) {
      console.error('Error loading contact content:', error);
      toast.error(isEnglish ? "Failed to load contact settings" : "فشل في تحميل إعدادات الاتصال");
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('website_content')
        .upsert({ 
          section: 'contact',
          content: content as unknown as Json,
          last_updated: new Date().toISOString()
        });

      if (error) throw error;

      toast.success(
        isEnglish 
          ? "Contact settings saved successfully" 
          : "تم حفظ إعدادات الاتصال بنجاح"
      );
    } catch (error) {
      console.error('Error saving contact settings:', error);
      toast.error(
        isEnglish 
          ? "Failed to save contact settings" 
          : "فشل في حفظ إعدادات الاتصال"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (
    lang: 'en' | 'ar',
    field: keyof ContactContent['en'],
    value: string
  ) => {
    setContent(prev => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        [field]: value
      }
    }));
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-tajawal">
          {isEnglish ? "Contact Settings" : "إعدادات الاتصال"}
        </h2>
        <Button 
          onClick={handleSave}
          disabled={isSaving}
          className="font-tajawal"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin ml-2" />
          ) : (
            <Save className="w-4 h-4 ml-2" />
          )}
          {isEnglish ? "Save Changes" : "حفظ التغييرات"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* English Content */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold mb-4">English Content</h3>
          <div>
            <Label>Title</Label>
            <Input
              value={content.en.title}
              onChange={(e) => handleChange('en', 'title', e.target.value)}
            />
          </div>
          <div>
            <Label>Subtitle</Label>
            <Textarea
              value={content.en.subtitle}
              onChange={(e) => handleChange('en', 'subtitle', e.target.value)}
            />
          </div>
          <div>
            <Label>WhatsApp</Label>
            <Input
              value={content.en.whatsapp}
              onChange={(e) => handleChange('en', 'whatsapp', e.target.value)}
              dir="ltr"
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              value={content.en.email}
              onChange={(e) => handleChange('en', 'email', e.target.value)}
              dir="ltr"
            />
          </div>
          <div>
            <Label>Phone</Label>
            <Input
              value={content.en.phone}
              onChange={(e) => handleChange('en', 'phone', e.target.value)}
              dir="ltr"
            />
          </div>
          <div>
            <Label>Address</Label>
            <Textarea
              value={content.en.address}
              onChange={(e) => handleChange('en', 'address', e.target.value)}
            />
          </div>
        </div>

        {/* Arabic Content */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold mb-4 font-tajawal">المحتوى العربي</h3>
          <div>
            <Label className="font-tajawal">العنوان</Label>
            <Input
              value={content.ar.title}
              onChange={(e) => handleChange('ar', 'title', e.target.value)}
              className="font-tajawal"
            />
          </div>
          <div>
            <Label className="font-tajawal">العنوان الفرعي</Label>
            <Textarea
              value={content.ar.subtitle}
              onChange={(e) => handleChange('ar', 'subtitle', e.target.value)}
              className="font-tajawal"
            />
          </div>
          <div>
            <Label className="font-tajawal">واتساب</Label>
            <Input
              value={content.ar.whatsapp}
              onChange={(e) => handleChange('ar', 'whatsapp', e.target.value)}
              dir="ltr"
              className="font-tajawal"
            />
          </div>
          <div>
            <Label className="font-tajawal">البريد الإلكتروني</Label>
            <Input
              type="email"
              value={content.ar.email}
              onChange={(e) => handleChange('ar', 'email', e.target.value)}
              dir="ltr"
              className="font-tajawal"
            />
          </div>
          <div>
            <Label className="font-tajawal">رقم الهاتف</Label>
            <Input
              value={content.ar.phone}
              onChange={(e) => handleChange('ar', 'phone', e.target.value)}
              dir="ltr"
              className="font-tajawal"
            />
          </div>
          <div>
            <Label className="font-tajawal">العنوان</Label>
            <Textarea
              value={content.ar.address}
              onChange={(e) => handleChange('ar', 'address', e.target.value)}
              className="font-tajawal"
            />
          </div>
        </div>
      </div>
    </Card>
  );
};
