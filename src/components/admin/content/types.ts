
import { Json } from "@/integrations/supabase/types";

// Basic type definitions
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

export interface CommonSectionProps {
  isEnglish: boolean;
}

export interface SubPage {
  id: string;
  slug: string;
  content: {
    en: {
      title: string;
      subtitle?: string;
      description: string;
      images?: string[];
      metaTitle?: string;
      metaDescription?: string;
    };
    ar: {
      title: string;
      subtitle?: string;
      description: string;
      images?: string[];
      metaTitle?: string;
      metaDescription?: string;
    };
  };
}

export interface PageData {
  [key: string]: {
    en: {
      title: string;
      subtitle?: string;
      description: string;
    };
    ar: {
      title: string;
      subtitle?: string;
      description: string;
    };
  };
}

// Section prop interfaces
export interface HeadersSectionProps extends React.ComponentProps<'div'> {
  isEnglish: boolean;
}

export interface CardsSectionProps extends React.ComponentProps<'div'> {
  isEnglish: boolean;
}

export interface PagesSectionProps extends React.ComponentProps<'div'> {
  isEnglish: boolean;
}

export interface NewsSectionProps extends React.ComponentProps<'div'> {
  isEnglish: boolean;
  newsItems: NewsItem[];
  setNewsItems: (items: NewsItem[]) => void;
}

export interface DealsSectionProps extends React.ComponentProps<'div'> {
  isEnglish: boolean;
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
}

export interface IslandsSectionProps extends React.ComponentProps<'div'> {
  isEnglish: boolean;
  islands: IslandCard[];
  onUpdateIsland: (index: number, field: keyof IslandCard, value: string) => void;
}

export interface AsiaSectionProps extends React.ComponentProps<'div'> {
  isEnglish: boolean;
  packages: AsiaCard[];
  onUpdatePackage: (index: number, field: keyof AsiaCard, value: string) => void;
}

export interface EuropeSectionProps extends React.ComponentProps<'div'> {
  isEnglish: boolean;
  packages: EuropeCard[];
  onUpdatePackage: (index: number, field: keyof EuropeCard, value: string) => void;
}
