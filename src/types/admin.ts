
export interface MenuItem {
  id: string;
  name_en: string;
  name_ar: string;
  link: string;
  order_index: number;
  created_at?: string;
  updated_at?: string;
}

export interface HeaderSettings {
  id: string;
  company_name_en: string;
  company_name_ar: string;
  logo_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface WebsiteContent {
  [key: string]: ContentSection;
}

export interface ContentSection {
  title?: {
    en: string;
    ar: string;
  };
  items?: ServiceItem[];
  packages?: DealPackage[];
  links?: SocialMediaLink[];
  visible?: boolean;
}

// This interface represents the JSON-compatible version of ContentSection
// that can be safely stored in and retrieved from Supabase
export interface JsonContentSection {
  title?: {
    en: string;
    ar: string;
  };
  items?: JsonServiceItem[];
  packages?: JsonDealPackage[];
  links?: JsonSocialMediaLink[];
  visible?: boolean;
  [key: string]: any;
}

export interface ServiceItem {
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  link: string;
  image?: string;
}

// JSON-compatible version of ServiceItem
export interface JsonServiceItem {
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  link: string;
  image?: string;
  [key: string]: any;
}

export interface DealPackage {
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  price: {
    en: string;
    ar: string;
  };
  image: string;
  link: string;
}

// JSON-compatible version of DealPackage
export interface JsonDealPackage {
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  price: {
    en: string;
    ar: string;
  };
  image: string;
  link: string;
  [key: string]: any;
}

export interface SocialMediaLink {
  name: string;
  url: string;
  icon: string;
}

// JSON-compatible version of SocialMediaLink
export interface JsonSocialMediaLink {
  name: string;
  url: string;
  icon: string;
  [key: string]: any;
}

export interface ExternalLink {
  id: string;
  key: string;
  url: string;
  created_at?: string;
  updated_at?: string;
}
