import { Json } from "@/integrations/supabase/types";
import React from 'react';

export interface NewsTickerContent {
  isVisible: boolean;
}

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

// Base interface for common props
export interface BaseProps {
  isEnglish: boolean;
}

// Props interfaces
export interface HeadersSectionProps extends BaseProps {}

export interface NewsSectionProps extends BaseProps {
  newsItems: NewsItem[];
  setNewsItems: (items: NewsItem[]) => void;
}

export interface CardsSectionProps extends BaseProps {}

export interface PagesSectionProps extends BaseProps {}

export interface DealsSectionProps extends BaseProps {
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
}

export interface IslandsSectionProps extends BaseProps {
  islands: IslandCard[];
  onUpdateIsland: (index: number, field: keyof IslandCard, value: string) => void;
}

export interface AsiaSectionProps extends BaseProps {
  packages: AsiaCard[];
  onUpdatePackage: (index: number, field: keyof AsiaCard, value: string) => void;
}

export interface EuropeSectionProps extends BaseProps {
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

// Component type definitions
export type HeadersSectionComponent = React.FC<HeadersSectionProps>;
export type NewsSectionComponent = React.FC<NewsSectionProps>;
export type CardsSectionComponent = React.FC<CardsSectionProps>;
export type PagesSectionComponent = React.FC<PagesSectionProps>;
export type DealsSectionComponent = React.FC<DealsSectionProps>;
export type IslandsSectionComponent = React.FC<IslandsSectionProps>;
export type AsiaSectionComponent = React.FC<AsiaSectionProps>;
export type EuropeSectionComponent = React.FC<EuropeSectionProps>;

export interface ContactContent extends Record<string, Json> {
  en: {
    title: string;
    subtitle: string;
    whatsapp: string;
    email: string;
    phone: string;
    address: string;
  };
  ar: {
    title: string;
    subtitle: string;
    whatsapp: string;
    email: string;
    phone: string;
    address: string;
  };
}

export interface ContactSectionProps extends BaseProps {}
