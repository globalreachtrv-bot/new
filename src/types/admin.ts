
export interface MenuItem {
  id: string;
  name_en: string;
  name_ar: string;
  link: string;
  order_index: number;
}

export interface BilateralText {
  en: string;
  ar: string;
}

export interface HeaderSettings {
  id: string;
  company_name_en: string;
  company_name_ar: string;
  logo_url: string;
}

export interface ContentItem {
  id?: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  image_url?: string;
  price?: string;
  link?: string;
}

export interface DealPackage {
  id?: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  image_url?: string;
  price?: string;
  days?: string;
  includes?: string[];
  destination?: string;
}

export interface ContentSection {
  title?: BilateralText;
  items?: ContentItem[];
  packages?: DealPackage[];
  visible?: boolean;
  links?: SocialMediaLink[];
}

export interface WebsiteContent {
  [key: string]: ContentSection;
}

export interface SocialMediaLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ExternalLink {
  id: string;
  key: string;
  url: string;
  created_at?: string;
  updated_at?: string;
}
