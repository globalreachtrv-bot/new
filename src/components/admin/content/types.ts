
import { Json } from "@/integrations/supabase/types";
import React from 'react';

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

// Common interface for isEnglish prop
export interface CommonProps {
  isEnglish: boolean;
}

// Section prop interfaces
export interface HeadersSectionProps {
  isEnglish: boolean;
}

export interface NewsSectionProps {
  isEnglish: boolean;
  newsItems: NewsItem[];
  setNewsItems: (items: NewsItem[]) => void;
}

export interface CardsSectionProps {
  isEnglish: boolean;
}

export interface PagesSectionProps {
  isEnglish: boolean;
}

export interface DealsSectionProps {
  isEnglish: boolean;
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
}

export interface IslandsSectionProps {
  isEnglish: boolean;
  islands: IslandCard[];
  onUpdateIsland: (index: number, field: keyof IslandCard, value: string) => void;
}

export interface AsiaSectionProps {
  isEnglish: boolean;
  packages: AsiaCard[];
  onUpdatePackage: (index: number, field: keyof AsiaCard, value: string) => void;
}

export interface EuropeSectionProps {
  isEnglish: boolean;
  packages: EuropeCard[];
  onUpdatePackage: (index: number, field: keyof EuropeCard, value: string) => void;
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
