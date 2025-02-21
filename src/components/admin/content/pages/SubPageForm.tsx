
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { SubPage } from "../types";

interface SubPageFormProps {
  page: SubPage;
  isEnglish: boolean;
  uploadingImage: boolean;
  onUpdatePage: (pageId: string, lang: 'en' | 'ar', field: string, value: string) => void;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const SubPageForm = ({
  page,
  isEnglish,
  uploadingImage,
  onUpdatePage,
  onImageUpload
}: SubPageFormProps) => {
  return (
    <Card className="p-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* English Content */}
        <div className="space-y-4">
          <h4 className="font-bold text-gray-700">English Content</h4>
          <div>
            <Label>Title</Label>
            <Input
              value={page.content.en.title}
              onChange={(e) => onUpdatePage(page.id, 'en', 'title', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Subtitle</Label>
            <Input
              value={page.content.en.subtitle || ''}
              onChange={(e) => onUpdatePage(page.id, 'en', 'subtitle', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={page.content.en.description}
              onChange={(e) => onUpdatePage(page.id, 'en', 'description', e.target.value)}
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
              value={page.content.ar.title}
              onChange={(e) => onUpdatePage(page.id, 'ar', 'title', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label>العنوان الفرعي</Label>
            <Input
              value={page.content.ar.subtitle || ''}
              onChange={(e) => onUpdatePage(page.id, 'ar', 'subtitle', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label>الوصف</Label>
            <Textarea
              value={page.content.ar.description}
              onChange={(e) => onUpdatePage(page.id, 'ar', 'description', e.target.value)}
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
              onChange={onImageUpload}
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
          {page.content.en.images?.map((image, index) => (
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
  );
};
