
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Textarea } from "@/components/ui/textarea";

interface PageContent {
  title: string;
  subtitle?: string;
  description?: string;
}

interface PageData {
  [key: string]: {
    en: PageContent;
    ar: PageContent;
  };
}

export interface PagesSectionProps {
  isEnglish: boolean;
}

export const PagesSection = ({ isEnglish }: PagesSectionProps) => {
  const [pagesContent, setPagesContent] = useState<PageData>({});
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPagesContent();
  }, []);

  const loadPagesContent = async () => {
    try {
      const { data, error } = await supabase
        .from('website_content')
        .select('content')
        .eq('section', 'pages')
        .single();

      if (error) throw error;

      if (data?.content) {
        // Cast the content to PageData after checking its structure
        const content = data.content as Record<string, { en: PageContent; ar: PageContent }>;
        setPagesContent(content);
      } else {
        // Initialize with default structure
        const defaultContent: PageData = {
          'cairo-hotels': {
            en: {
              title: 'Cairo Hotels',
              subtitle: 'Discover our best hotel deals in Cairo',
              description: 'Experience luxury accommodations in the heart of Cairo.'
            },
            ar: {
              title: 'فنادق القاهرة',
              subtitle: 'اكتشف أفضل عروض الفنادق في القاهرة',
              description: 'استمتع بإقامة فاخرة في قلب القاهرة'
            }
          }
        };
        setPagesContent(defaultContent);
      }
    } catch (error) {
      console.error('Error loading pages content:', error);
      toast.error(isEnglish ? "Failed to load pages content" : "فشل في تحميل محتوى الصفحات");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('website_content')
        .upsert({
          section: 'pages',
          content: pagesContent as any, // Cast to any to bypass type checking for the database operation
          last_updated: new Date().toISOString()
        });

      if (error) throw error;

      toast.success(isEnglish ? "Changes saved successfully" : "تم حفظ التغييرات بنجاح");
    } catch (error) {
      console.error('Error saving pages content:', error);
      toast.error(isEnglish ? "Failed to save changes" : "فشل في حفظ التغييرات");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdatePage = (pageId: string, lang: 'en' | 'ar', field: keyof PageContent, value: string) => {
    setPagesContent(prev => ({
      ...prev,
      [pageId]: {
        ...prev[pageId],
        [lang]: {
          ...prev[pageId][lang],
          [field]: value
        }
      }
    }));
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="text-center">
          {isEnglish ? "Loading..." : "جاري التحميل..."}
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-tajawal">
          {isEnglish ? "Pages Management" : "إدارة الصفحات"}
        </h2>
        <Button 
          onClick={handleSaveChanges}
          disabled={isSaving}
          className="font-tajawal"
        >
          <Save className="w-4 h-4 ml-2" />
          {isEnglish ? "Save Changes" : "حفظ التغييرات"}
        </Button>
      </div>

      <div className="space-y-8">
        {Object.entries(pagesContent).map(([pageId, content]) => (
          <Card key={pageId} className="p-4">
            <h3 className="text-lg font-bold mb-4 font-tajawal">
              {pageId}
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* English Content */}
              <div className="space-y-4">
                <h4 className="font-bold text-gray-700">English Content</h4>
                <div>
                  <Label>Title</Label>
                  <Input
                    value={content.en.title}
                    onChange={(e) => handleUpdatePage(pageId, 'en', 'title', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Subtitle</Label>
                  <Input
                    value={content.en.subtitle}
                    onChange={(e) => handleUpdatePage(pageId, 'en', 'subtitle', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={content.en.description}
                    onChange={(e) => handleUpdatePage(pageId, 'en', 'description', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Arabic Content */}
              <div className="space-y-4">
                <h4 className="font-bold text-gray-700">المحتوى العربي</h4>
                <div>
                  <Label>العنوان</Label>
                  <Input
                    value={content.ar.title}
                    onChange={(e) => handleUpdatePage(pageId, 'ar', 'title', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>العنوان الفرعي</Label>
                  <Input
                    value={content.ar.subtitle}
                    onChange={(e) => handleUpdatePage(pageId, 'ar', 'subtitle', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>الوصف</Label>
                  <Textarea
                    value={content.ar.description}
                    onChange={(e) => handleUpdatePage(pageId, 'ar', 'description', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
};
