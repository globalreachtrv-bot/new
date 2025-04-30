
export interface PackageItem {
  id: number;
  title: string;
  description: string[];
  price: string;
  image: string;
  destinations: string[];
  duration: string;
  highlights: string[];
  features?: string[]; // Added features as optional property
}

export type PackageArray = PackageItem[];
