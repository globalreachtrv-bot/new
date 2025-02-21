
import { Json } from "@/integrations/supabase/types";

export interface CardData {
  [key: string]: Json;
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
}

export interface CardsSectionProps {
  isEnglish: boolean;
}

export interface CardFormProps {
  card: CardData;
  index: number;
  isEnglish: boolean;
  onUpdateCard: (index: number, field: keyof CardData, value: string) => void;
  onRemoveCard: (index: number) => void;
  uploadingIndex: number | null;
  onImageUpload: (index: number, event: React.ChangeEvent<HTMLInputElement>) => void;
}
