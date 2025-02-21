
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Save, PlusCircle } from "lucide-react";
import { CardData, CardsSectionProps } from "./cards/types";
import { CardForm } from "./cards/CardForm";
import { loadCardsFromDB, saveCardsToDB, uploadCardImage } from "./cards/cardsService";

export const CardsSection = ({ isEnglish }: CardsSectionProps) => {
  const [cards, setCards] = useState<CardData[]>([]);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCards = async () => {
      try {
        const loadedCards = await loadCardsFromDB();
        if (loadedCards) {
          setCards(loadedCards);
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

  const handleImageUpload = async (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingIndex(index);
      const publicUrl = await uploadCardImage(file);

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
      await saveCardsToDB(cards);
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

  const handleRemoveCard = (index: number) => {
    const updatedCards = cards.filter((_, i) => i !== index);
    setCards(updatedCards);
    toast.success(isEnglish ? "Card removed" : "تم إزالة الكرت");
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
          <CardForm
            key={card.id}
            card={card}
            index={index}
            isEnglish={isEnglish}
            onUpdateCard={handleUpdateCard}
            onRemoveCard={handleRemoveCard}
            uploadingIndex={uploadingIndex}
            onImageUpload={handleImageUpload}
          />
        ))}
      </div>
    </Card>
  );
};
