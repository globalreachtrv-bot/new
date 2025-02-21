
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { AsiaCard } from "./types";
import { Upload } from "lucide-react";

interface AsiaSectionProps {
  packages: AsiaCard[];
  onUpdatePackage: (index: number, field: keyof AsiaCard, value: string) => void;
}

export const AsiaSection = ({ packages, onUpdatePackage }: AsiaSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);

  const handleImageUpload = async (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) throw new Error('Upload failed');

      const data = await response.json();
      onUpdatePackage(index, 'image', data.url);
      toast.success(isEnglish ? "Image uploaded successfully" : "تم رفع الصورة بنجاح");
    } catch (error) {
      toast.error(isEnglish ? "Failed to upload image" : "فشل في رفع الصورة");
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6 font-tajawal">
        {isEnglish ? "Asia Packages" : "باقات آسيا"}
      </h2>
      <div className="space-y-8">
        {packages.map((pkg, index) => (
          <Card key={index} className="p-4">
            <div className="relative">
              <span className="absolute -top-3 -right-3 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                {index + 1}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative h-48">
                    <img 
                      src={pkg.image} 
                      alt={pkg.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <div className="absolute bottom-2 right-2">
                      <input
                        type="file"
                        id={`asia-image-upload-${index}`}
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(index, e)}
                      />
                      <label
                        htmlFor={`asia-image-upload-${index}`}
                        className="bg-white/90 hover:bg-white transition-colors duration-200 text-primary p-2 rounded-lg cursor-pointer flex items-center gap-2 shadow-lg"
                      >
                        <Upload className="w-4 h-4" />
                        <span className="text-sm font-tajawal">
                          {isEnglish ? "Upload Image" : "رفع صورة"}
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
                      value={pkg.title}
                      onChange={(e) => onUpdatePackage(index, 'title', e.target.value)}
                      className="mt-1"
                    />
                    <Button 
                      className="w-full mt-2 font-tajawal"
                      onClick={() => {
                        toast.success(isEnglish ? "Title updated successfully" : "تم تحديث العنوان بنجاح");
                      }}
                    >
                      {isEnglish ? "Update Title" : "تحديث العنوان"}
                    </Button>
                  </div>
                  <div>
                    <Label className="font-tajawal">
                      {isEnglish ? "Description" : "الوصف"}
                    </Label>
                    <Input
                      value={pkg.description}
                      onChange={(e) => onUpdatePackage(index, 'description', e.target.value)}
                      className="mt-1"
                    />
                    <Button 
                      className="w-full mt-2 font-tajawal"
                      onClick={() => {
                        toast.success(isEnglish ? "Description updated successfully" : "تم تحديث الوصف بنجاح");
                      }}
                    >
                      {isEnglish ? "Update Description" : "تحديث الوصف"}
                    </Button>
                  </div>
                  <div>
                    <Label className="font-tajawal">
                      {isEnglish ? "Price" : "السعر"}
                    </Label>
                    <Input
                      value={pkg.price}
                      onChange={(e) => onUpdatePackage(index, 'price', e.target.value)}
                      className="mt-1"
                    />
                    <Button 
                      className="w-full mt-2 font-tajawal"
                      onClick={() => {
                        toast.success(isEnglish ? "Price updated successfully" : "تم تحديث السعر بنجاح");
                      }}
                    >
                      {isEnglish ? "Update Price" : "تحديث السعر"}
                    </Button>
                  </div>
                  <div>
                    <Label className="font-tajawal">
                      {isEnglish ? "Link" : "الرابط"}
                    </Label>
                    <Input
                      value={pkg.link}
                      onChange={(e) => onUpdatePackage(index, 'link', e.target.value)}
                      className="mt-1"
                    />
                    <Button 
                      className="w-full mt-2 font-tajawal"
                      onClick={() => {
                        toast.success(isEnglish ? "Link updated successfully" : "تم تحديث الرابط بنجاح");
                      }}
                    >
                      {isEnglish ? "Update Link" : "تحديث الرابط"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
};
