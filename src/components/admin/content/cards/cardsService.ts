
import { supabase } from "@/integrations/supabase/client";
import { CardData } from "./types";
import { Json } from "@/integrations/supabase/types";

export const loadCardsFromDB = async () => {
  const { data, error } = await supabase
    .from('website_content')
    .select('content')
    .eq('section', 'cards')
    .single();

  if (error) throw error;
  return data?.content as CardData[];
};

export const saveCardsToDB = async (cards: CardData[]) => {
  const { error } = await supabase
    .from('website_content')
    .upsert({
      section: 'cards',
      content: cards as unknown as Json,
      last_updated: new Date().toISOString()
    });

  if (error) throw error;
};

export const uploadCardImage = async (file: File) => {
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

  return publicUrl;
};
