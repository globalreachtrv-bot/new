
import { Json } from "@/integrations/supabase/types";

export interface NewsItem {
  id: string;
  textEn: string;
  textAr: string;
}

export interface NewsTickerContent extends Record<string, Json> {
  isVisible: boolean;
}

export interface DealCard {
  title: string;
  price: string;
  description: string;
  image: string;
  link: string;
}

export interface IslandCard {
  title: string;
  description: string;
  price: string;
  image: string;
  link: string;
}

export interface AsiaCard {
  title: string;
  description: string;
  price: string;
  image: string;
  link: string;
}

export interface EuropeCard {
  title: string;
  description: string;
  price: string;
  image: string;
  link: string;
}
