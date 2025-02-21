
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, Trash2 } from "lucide-react";
import { CardFormProps } from "./types";

export const CardForm = ({ 
  card, 
  index, 
  isEnglish, 
  onUpdateCard, 
  onRemoveCard,
  uploadingIndex,
  onImageUpload 
}: CardFormProps) => {
  return (
    <Card className="p-4">
      <div className="flex justify-between mb-4">
        <div className="text-sm text-gray-500">
          {isEnglish ? "Card" : "كرت"} {index + 1}
        </div>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onRemoveCard(index)}
          className="font-tajawal"
        >
          <Trash2 className="w-4 h-4 ml-2" />
          {isEnglish ? "Remove" : "إزالة"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="relative h-48">
            <img 
              src={card.image || '/placeholder.svg'} 
              alt={card.title}
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute bottom-2 right-2">
              <input
                type="file"
                id={`card-image-${index}`}
                className="hidden"
                accept="image/*"
                onChange={(e) => onImageUpload(index, e)}
                disabled={uploadingIndex !== null}
              />
              <label
                htmlFor={`card-image-${index}`}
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
              value={card.title}
              onChange={(e) => onUpdateCard(index, 'title', e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label className="font-tajawal">
              {isEnglish ? "Description" : "الوصف"}
            </Label>
            <Input
              value={card.description}
              onChange={(e) => onUpdateCard(index, 'description', e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label className="font-tajawal">
              {isEnglish ? "Link" : "الرابط"}
            </Label>
            <Input
              value={card.link}
              onChange={(e) => onUpdateCard(index, 'link', e.target.value)}
              className="mt-1"
            />
          </div>
        </div>
      </div>
    </Card>
  );
};
