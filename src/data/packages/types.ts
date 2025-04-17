
export interface PackageItem {
  id: number;
  title: string;
  titleAr?: string;
  description: string[];
  descriptionAr?: string[];
  price: string;
  image: string;
  destinations: string[];
  duration: string;
  durationAr?: string;
  highlights: string[];
  highlightsAr?: string[];
  includes?: string[];
}
