
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Save, Plus } from "lucide-react";
import { PagesSectionProps, PageData, SubPage } from "./types";
import { SubPagesList } from "./pages/SubPagesList";
import { SubPageForm } from "./pages/SubPageForm";
import { loadPagesFromDB, savePagesContent, uploadPageImage } from "./pages/pagesService";

export const PagesSection = ({ isEnglish }: PagesSectionProps) => {
  const [pagesContent, setPagesContent] = useState<PageData>({});
  const [subPages, setSubPages] = useState<SubPage[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPage, setSelectedPage] = useState<SubPage | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      const data = await loadPagesFromDB();
      if (data) {
        setPagesContent(data.pagesContent);
        setSubPages(data.subPages || []);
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
      await savePagesContent(pagesContent, subPages);
      toast.success(isEnglish ? "Changes saved successfully" : "تم حفظ التغييرات بنجاح");
    } catch (error) {
      console.error('Error saving pages content:', error);
      toast.error(isEnglish ? "Failed to save changes" : "فشل في حفظ التغييرات");
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !selectedPage) return;

    try {
      setUploadingImage(true);
      const publicUrl = await uploadPageImage(file);

      const updatedPages = subPages.map(page => {
        if (page.id === selectedPage.id) {
          return {
            ...page,
            content: {
              ...page.content,
              en: {
                ...page.content.en,
                images: [...(page.content.en.images || []), publicUrl]
              },
              ar: {
                ...page.content.ar,
                images: [...(page.content.ar.images || []), publicUrl]
              }
            }
          };
        }
        return page;
      });

      setSubPages(updatedPages);
      toast.success(isEnglish ? "Image uploaded successfully" : "تم رفع الصورة بنجاح");
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(isEnglish ? "Failed to upload image" : "فشل في رفع الصورة");
    } finally {
      setUploadingImage(false);
    }
  };

  const addNewSubpage = () => {
    const newPage: SubPage = {
      id: crypto.randomUUID(),
      slug: 'new-page',
      content: {
        en: {
          title: 'New Page',
          description: '',
          images: []
        },
        ar: {
          title: 'صفحة جديدة',
          description: '',
          images: []
        }
      }
    };
    setSubPages([...subPages, newPage]);
    setSelectedPage(newPage);
  };

  const updateSubPage = (pageId: string, lang: 'en' | 'ar', field: string, value: string) => {
    setSubPages(prev => prev.map(page => {
      if (page.id === pageId) {
        return {
          ...page,
          content: {
            ...page.content,
            [lang]: {
              ...page.content[lang],
              [field]: value
            }
          }
        };
      }
      return page;
    }));
  };

  const deleteSubPage = (pageId: string) => {
    setSubPages(prev => prev.filter(page => page.id !== pageId));
    if (selectedPage?.id === pageId) {
      setSelectedPage(null);
    }
    toast.success(isEnglish ? "Page deleted successfully" : "تم حذف الصفحة بنجاح");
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
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold font-tajawal">
            {isEnglish ? "Subpages Management" : "إدارة الصفحات الفرعية"}
          </h2>
          <div className="flex gap-2">
            <Button 
              onClick={addNewSubpage}
              variant="outline"
              className="font-tajawal"
            >
              <Plus className="w-4 h-4 ml-2" />
              {isEnglish ? "Add Subpage" : "إضافة صفحة"}
            </Button>
            <Button 
              onClick={handleSaveChanges}
              disabled={isSaving}
              className="font-tajawal"
            >
              <Save className="w-4 h-4 ml-2" />
              {isEnglish ? "Save All Changes" : "حفظ جميع التغييرات"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <SubPagesList
              pages={subPages}
              isEnglish={isEnglish}
              onEdit={setSelectedPage}
              onDelete={deleteSubPage}
            />
          </div>

          {selectedPage && (
            <div className="lg:col-span-2">
              <SubPageForm
                page={selectedPage}
                isEnglish={isEnglish}
                uploadingImage={uploadingImage}
                onUpdatePage={updateSubPage}
                onImageUpload={handleImageUpload}
              />
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
