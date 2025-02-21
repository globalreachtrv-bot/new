
import { Upload, Loader2 } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface DealImageUploadProps {
  index: number;
  image: string;
  title: string;
  uploadingIndex: number | null;
  onImageUpdate: (index: number, value: string) => void;
  setUploadingIndex: (index: number | null) => void;
}

export const DealImageUpload = ({
  index,
  image,
  title,
  uploadingIndex,
  onImageUpdate,
  setUploadingIndex,
}: DealImageUploadProps) => {
  const { isEnglish } = useContext(LanguageContext);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingIndex(index);

      const fileExt = file.name.split('.').pop();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const filePath = `deals/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      onImageUpdate(index, publicUrl);
      toast.success(isEnglish ? "Image uploaded and saved automatically" : "تم رفع وحفظ الصورة تلقائياً", {
        duration: 2000,
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(isEnglish ? "Failed to upload image" : "فشل في رفع الصورة");
    } finally {
      setUploadingIndex(null);
    }
  };

  return (
    <div className="relative h-48">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover rounded-lg"
      />
      <div className="absolute bottom-2 right-2">
        <input
          type="file"
          id={`image-upload-${index}`}
          className="hidden"
          accept="image/*"
          onChange={handleImageUpload}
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
  );
};
