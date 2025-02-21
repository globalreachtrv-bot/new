
import { useContext, useEffect } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DealCard } from "./types";
import { Upload, Loader2, Save } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";

interface DealsSectionProps {
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
}

export const DealsSection = ({ deals, onUpdateDeal }: DealsSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadDeals();
  }, []);

  const loadDeals = async () => {
    try {
      const { data, error } = await supabase
        .from('website_content')
        .select('content')
        .eq('section', 'deals')
        .single();

      if (error) throw error;

      if (data?.content) {
        // Safely cast the JSON data to DealCard[]
        const dealsData = data.content as unknown as DealCard[];
        dealsData.forEach((deal, index) => {
          Object.keys(deal).forEach((key) => {
            onUpdateDeal(index, key as keyof DealCard, deal[key as keyof DealCard]);
          });
        });
      }
    } catch (error) {
      console.error('Error loading deals:', error);
      toast.error(isEnglish ? "Failed to load deals" : "فشل في تحميل العروض");
    }
  };

  const handleImageUpload = async (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingIndex(index);

      // Create unique file name
      const fileExt = file.name.split('.').pop();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const filePath = `deals/${fileName}`;

      // Upload the file to Supabase storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      // Update the deal with the new image URL
      onUpdateDeal(index, 'image', publicUrl);
      
      toast.success(isEnglish ? "Image uploaded successfully" : "تم رفع الصورة بنجاح");
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(isEnglish ? "Failed to upload image" : "فشل في رفع الصورة");
    } finally {
      setUploadingIndex(null);
    }
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      // Cast deals array to Json type for Supabase
      const dealsJson = deals as unknown as Json;
      
      const { error } = await supabase
        .from('website_content')
        .update({ 
          content: dealsJson,
          last_updated: new Date().toISOString()
        })
        .eq('section', 'deals');

      if (error) throw error;

      await supabase
        .from('content_updates')
        .insert({
          section: 'deals',
          changes: dealsJson,
          updated_by: 'admin'
        });

      toast.success(isEnglish ? "Deals updated successfully" : "تم تحديث العروض بنجاح");
    } catch (error) {
      console.error('Error saving deals:', error);
      toast.error(isEnglish ? "Failed to save deals" : "فشل في حفظ العروض");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-tajawal">
          {isEnglish ? "Deal Of Month" : "عرض الشهر"}
        </h2>
        <Button 
          onClick={handleSaveChanges}
          disabled={isSaving}
          className="font-tajawal"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          {isEnglish ? "Save Changes" : "حفظ التغييرات"}
        </Button>
      </div>
      <div className="space-y-8">
        {deals.map((deal, index) => (
          <Card key={index} className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48">
                  <img 
                    src={deal.image} 
                    alt={deal.title} 
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <div className="absolute bottom-2 right-2">
                    <input
                      type="file"
                      id={`image-upload-${index}`}
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(index, e)}
                      disabled={uploadingIndex !== null}
                    />
                    <label
                      htmlFor={`image-upload-${index}`}
                      className={`bg-white/90 hover:bg-white transition-colors duration-200 text-primary p-2 rounded-lg cursor-pointer flex items-center gap-2 shadow-lg ${uploadingIndex === index ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {uploadingIndex === index ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4" />
                      )}
                      <span className="text-sm font-tajawal">
                        {uploadingIndex === index 
                          ? (isEnglish ? "Uploading..." : "جاري الرفع...")
                          : (isEnglish ? "Upload Image" : "رفع صورة")
                        }
                      </span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Title" : "العنوان"}
                  </Label>
                  <Input
                    value={deal.title}
                    onChange={(e) => onUpdateDeal(index, 'title', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Description" : "الوصف"}
                  </Label>
                  <Input
                    value={deal.description}
                    onChange={(e) => onUpdateDeal(index, 'description', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Price" : "السعر"}
                  </Label>
                  <Input
                    value={deal.price}
                    onChange={(e) => onUpdateDeal(index, 'price', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Link" : "الرابط"}
                  </Label>
                  <Input
                    value={deal.link}
                    onChange={(e) => onUpdateDeal(index, 'link', e.target.value)}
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
