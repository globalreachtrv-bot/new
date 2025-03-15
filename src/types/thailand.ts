
export interface ThailandPackage {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
}

export interface HotelInfo {
  name: string;
  description: string;
  stars: number;
  image: string;
}

export interface TimelineDay {
  day: string;
  title: string;
  description: string;
  hotel: HotelInfo;
}

export interface ThailandContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  packages: ThailandPackage[];
  faq: {
    question: string;
    answer: string;
  }[];
}
