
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
}

export const validateServiceItem = (
  item: ServiceItem,
  isEnglish: boolean
): string[] => {
  const errors: string[] = [];
  
  if (!item.title.en.trim() || !item.title.ar.trim()) {
    errors.push(isEnglish ? "Title is required in both languages" : "العنوان مطلوب باللغتين");
  }
  
  if (!item.description.en.trim() || !item.description.ar.trim()) {
    errors.push(isEnglish ? "Description is required in both languages" : "الوصف مطلوب باللغتين");
  }
  
  if (!item.link.trim()) {
    errors.push(isEnglish ? "Link is required" : "الرابط مطلوب");
  }
  
  return errors;
};

export const validateAllServiceItems = (
  items: ServiceItem[],
  isEnglish: boolean
): { valid: boolean; errors: string[] } => {
  const allErrors: string[] = [];
  
  items.forEach((item, index) => {
    const itemErrors = validateServiceItem(item, isEnglish);
    if (itemErrors.length > 0) {
      allErrors.push(
        `${isEnglish ? `Service ${index + 1}` : `الخدمة ${index + 1}`}: ${itemErrors.join(', ')}`
      );
    }
  });
  
  return {
    valid: allErrors.length === 0,
    errors: allErrors
  };
};
