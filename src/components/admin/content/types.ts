
import { Json } from "@/integrations/supabase/types";

export interface NewsItem {
  id: string;
  textEn: string;
  textAr: string;
}

export interface NewsTickerContent extends Record<string, Json> {
  isVisible: boolean;
}
