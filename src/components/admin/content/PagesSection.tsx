
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Save, Plus, Pencil, Trash2, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Textarea } from "@/components/ui/textarea";
import { PagesSectionProps, PageData, SubPage } from "./types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const PagesSection = ({ isEnglish }: PagesSectionProps) => {
  const [pagesContent, setPagesContent] = useState<PageData>({});
  const [subPages, setSubPages] = useState<SubPage[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPage, setSelectedPage] = useState<SubPage | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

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
        const content = data.content as unknown as PageData;
        const pages = data.content as unknown as { subPages?: SubPage[] };
        setPagesContent(content);
        if (pages.subPages) {
          setSubPages(pages.subPages);
        }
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
      const contentToSave = {
        ...pagesContent,
        subPages
      };

      const { error } = await supabase
        .from('website_content')
        .upsert({
          section: 'pages',
          content: contentToSave as unknown as Json,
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

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !selectedPage) return;

    try {
      setUploadingImage(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const filePath = `pages/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      // Update the selected page's images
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
          {/* Subpages List */}
          <div className="lg:col-span-1">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{isEnglish ? "Page Title" : "عنوان الصفحة"}</TableHead>
                  <TableHead className="w-[100px]">{isEnglish ? "Actions" : "إجراءات"}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subPages.map((page) => (
                  <TableRow key={page.id}>
                    <TableCell>{page.content[isEnglish ? 'en' : 'ar'].title}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedPage(page)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteSubPage(page.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Edit Form */}
          {selectedPage && (
            <div className="lg:col-span-2">
              <Card className="p-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* English Content */}
                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-700">English Content</h4>
                    <div>
                      <Label>Title</Label>
                      <Input
                        value={selectedPage.content.en.title}
                        onChange={(e) => updateSubPage(selectedPage.id, 'en', 'title', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Subtitle</Label>
                      <Input
                        value={selectedPage.content.en.subtitle || ''}
                        onChange={(e) => updateSubPage(selectedPage.id, 'en', 'subtitle', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={selectedPage.content.en.description}
                        onChange={(e) => updateSubPage(selectedPage.id, 'en', 'description', e.target.value)}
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
                        value={selectedPage.content.ar.title}
                        onChange={(e) => updateSubPage(selectedPage.id, 'ar', 'title', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>العنوان الفرعي</Label>
                      <Input
                        value={selectedPage.content.ar.subtitle || ''}
                        onChange={(e) => updateSubPage(selectedPage.id, 'ar', 'subtitle', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>الوصف</Label>
                      <Textarea
                        value={selectedPage.content.ar.description}
                        onChange={(e) => updateSubPage(selectedPage.id, 'ar', 'description', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Image Upload Section */}
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <Label>{isEnglish ? "Images" : "الصور"}</Label>
                    <div>
                      <input
                        type="file"
                        id="page-image"
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={uploadingImage}
                      />
                      <label
                        htmlFor="page-image"
                        className="cursor-pointer"
                      >
                        <Button
                          type="button"
                          variant="outline"
                          disabled={uploadingImage}
                        >
                          <Upload className="w-4 h-4 ml-2" />
                          {isEnglish ? "Upload Image" : "رفع صورة"}
                        </Button>
                      </label>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {selectedPage.content.en.images?.map((image, index) => (
                      <div key={index} className="relative aspect-video">
                        <img
                          src={image}
                          alt={`Page image ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
