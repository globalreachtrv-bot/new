
export interface Hotel {
  title: string;
  stars: number;
  description: string;
  images: string[];
  price?: string;
}

export interface CairoHotelsContent {
  title: string;
  subtitle: string;
  bookNow: string;
  hotels: Hotel[];
}

export interface CairoHotelsData {
  en: CairoHotelsContent;
  ar: CairoHotelsContent;
}
