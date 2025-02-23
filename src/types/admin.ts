
export interface MenuItem {
  id: string;
  name_en: string;
  name_ar: string;
  link: string;
  order_index: number;
}

export interface HeaderSettings {
  id: string;
  company_name_en: string;
  company_name_ar: string;
  logo_url: string;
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

export interface ContentSection {
  title: {
    en: string;
    ar: string;
  };
  packages?: DealPackage[];
  items?: Array<{
    title: {
      en: string;
      ar: string;
    };
    description: {
      en: string;
      ar: string;
    };
    link: string;
  }>;
}

export interface WebsiteContent {
  [key: string]: ContentSection;
}

export interface ExternalLink {
  id: string;
  key: string;
  url: string;
}
