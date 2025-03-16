
export interface ValidationErrors {
  [index: number]: string[];
}

export const validatePackage = (
  pkg: {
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
  }, 
  isEnglish: boolean
): string[] => {
  const errors: string[] = [];
  
  if (!pkg.title.en.trim() || !pkg.title.ar.trim()) {
    errors.push(isEnglish ? "Title is required in both languages" : "العنوان مطلوب باللغتين");
  }
  
  if (!pkg.description.en.trim() || !pkg.description.ar.trim()) {
    errors.push(isEnglish ? "Description is required in both languages" : "الوصف مطلوب باللغتين");
  }
  
  if (!pkg.price.en.trim() || !pkg.price.ar.trim()) {
    errors.push(isEnglish ? "Price is required in both languages" : "السعر مطلوب باللغتين");
  }
  
  if (!pkg.image.trim()) {
    errors.push(isEnglish ? "Image URL is required" : "رابط الصورة مطلوب");
  }
  
  return errors;
};
