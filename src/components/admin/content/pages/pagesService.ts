
import { supabase } from "@/integrations/supabase/client";
import { SubPage, PageData } from "../types";
import { Json } from "@/integrations/supabase/types";

export const loadPagesFromDB = async () => {
  const { data, error } = await supabase
    .from('website_content')
    .select('content')
    .eq('section', 'pages')
    .single();

  if (error) throw error;
  
  // First cast to unknown, then to the expected type
  const content = data?.content as unknown as { pagesContent: PageData; subPages: SubPage[] };
  return content;
};

export const savePagesContent = async (pagesContent: PageData, subPages: SubPage[]) => {
  const contentToSave = {
    pagesContent,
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
};

export const uploadPageImage = async (file: File) => {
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

  return publicUrl;
};
