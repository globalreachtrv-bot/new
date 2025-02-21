import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Upload, Save, PlusCircle, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";

interface CardData {
  [key: string]: Json;
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
}

interface CardsSectionProps {
  isEnglish: boolean;
}

export const CardsSection = ({ isEnglish }: CardsSectionProps) => {
  const [cards, setCards] = useState<CardData[]>([]);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load cards data from Supabase
  useEffect(() => {
    const loadCards = async () => {
      try {
        const { data, error } = await supabase
          .from('website_content')
          .select('content')
          .eq('section', 'cards')
          .single();

        if (error) throw error;

        if (data?.content) {
          setCards(data.content as CardData[]);
        } else {
          // Initialize with default special requests card if no cards exist
          const defaultCard: CardData = {
            id: crypto.randomUUID(),
            title: isEnglish ? "Special Requests" : "طلبات خاصة",
            description: "فلل ماربيا - منتجعات - بيوت ريفيه - كوخ",
            image: "",
            link: "/special-requests"
          };
          setCards([defaultCard]);
        }
      } catch (error) {
        console.error('Error loading cards:', error);
        toast.error(isEnglish ? "Failed to load cards" : "فشل في تحميل الكروت");
      } finally {
        setIsLoading(false);
      }
    };

    loadCards();
  }, [isEnglish]);

  const handleRemoveCard = (index: number) => {
    const updatedCards = cards.filter((_, i) => i !== index);
    setCards(updatedCards);
    toast.success(isEnglish ? "Card removed" : "تم إزالة الكرت");
  };

  const handleImageUpload = async (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingIndex(index);

      const fileExt = file.name.split('.').pop();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const filePath = `cards/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      const updatedCards = [...cards];
      updatedCards[index] = {
        ...updatedCards[index],
        image: publicUrl
      };
      setCards(updatedCards);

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
      const { error } = await supabase
        .from('website_content')
        .update({ 
          content: cards as Json,
          last_updated: new Date().toISOString()
        })
        .eq('section', 'cards');

      if (error) throw error;

      toast.success(isEnglish ? "Changes saved successfully" : "تم حفظ التغييرات بنجاح");
    } catch (error) {
      console.error('Error saving cards:', error);
      toast.error(isEnglish ? "Failed to save changes" : "فشل في حفظ التغييرات");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdateCard = (index: number, field: keyof CardData, value: string) => {
    const updatedCards = [...cards];
    updatedCards[index] = {
      ...updatedCards[index],
      [field]: value
    };
    setCards(updatedCards);
  };

  const addNewCard = () => {
    const newCard: CardData = {
      id: crypto.randomUUID(),
      title: isEnglish ? "New Card" : "كرت جديد",
      description: "",
      image: "",
      link: ""
    };
    setCards([...cards, newCard]);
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
          {isEnglish ? "Cards Management" : "إدارة الكروت"}
        </h2>
        <div className="flex gap-2">
          <Button 
            onClick={addNewCard}
            variant="outline"
            className="font-tajawal"
          >
            <PlusCircle className="w-4 h-4 ml-2" />
            {isEnglish ? "Add Card" : "إضافة كرت"}
          </Button>
          <Button 
            onClick={handleSaveChanges}
            disabled={isSaving}
            className="font-tajawal"
          >
            <Save className="w-4 h-4 ml-2" />
            {isEnglish ? "Save Changes" : "حفظ التغييرات"}
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        {cards.map((card, index) => (
          <Card key={card.id} className="p-4">
            <div className="flex justify-between mb-4">
              <div className="text-sm text-gray-500">
                {isEnglish ? "Card" : "كرت"} {index + 1}
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleRemoveCard(index)}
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
                      onChange={(e) => handleImageUpload(index, e)}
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
                    onChange={(e) => handleUpdateCard(index, 'title', e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Description" : "الوصف"}
                  </Label>
                  <Input
                    value={card.description}
                    onChange={(e) => handleUpdateCard(index, 'description', e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Link" : "الرابط"}
                  </Label>
                  <Input
                    value={card.link}
                    onChange={(e) => handleUpdateCard(index, 'link', e.target.value)}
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
