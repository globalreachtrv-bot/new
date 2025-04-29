
export interface PackageItem {
  id: number;
  title: string;
  description: string[];
  price: string;
  image: string;
  destinations: string[];
  duration: string;
  highlights: string[];
}

export type PackageArray = PackageItem[];
