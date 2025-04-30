
import { Coffee, Plane, Hotel, MapPin, DollarSign, CalendarDays, Flag, Users, Check, Utensils, Globe } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export const getIconForDescription = (text: string): LucideIcon => {
  const lowerText = text.toLowerCase();
  
  // Hotels and accommodations
  if (lowerText.includes('فندق') || 
      lowerText.includes('hotel') || 
      lowerText.includes('منتجع') || 
      lowerText.includes('resort') ||
      lowerText.includes('marriott') ||
      lowerText.includes('hilton') ||
      lowerText.includes('amari') ||
      lowerText.includes('komorebi') ||
      lowerText.includes('gino')
     ) {
    return Hotel;
  }
  
  // Time durations
  if (lowerText.includes('أيام') || 
      lowerText.includes('ليالي') || 
      lowerText.includes('days') || 
      lowerText.includes('nights') ||
      lowerText.match(/\d+\s*يوم/) ||
      lowerText.match(/\d+\s*ليالي/)
     ) {
    return CalendarDays;
  }
  
  // Food and meals
  if (lowerText.includes('إفطار') || 
      lowerText.includes('فطور') || 
      lowerText.includes('وجبة') || 
      lowerText.includes('breakfast') ||
      lowerText.includes('لشخصين')
     ) {
    return Coffee;
  }
  
  // Transport and airport
  if (lowerText.includes('استقبال') || 
      lowerText.includes('توديع') || 
      lowerText.includes('مطار') || 
      lowerText.includes('airport') ||
      lowerText.includes('سيارة') ||
      lowerText.includes('النقل')
     ) {
    return Plane;
  }
  
  // Tours and sightseeing
  if (lowerText.includes('جولات') || 
      lowerText.includes('سياحية') || 
      lowerText.includes('tour') ||
      lowerText.includes('مرشد')
     ) {
    return Flag;
  }
  
  // Tax and finances
  if (lowerText.includes('ضريبة') || lowerText.includes('tax')) {
    return DollarSign;
  }
  
  // Destinations
  if (lowerText.includes('بوكيت') || 
      lowerText.includes('باتومي') || 
      lowerText.includes('تبليسي') ||
      lowerText.includes('سراييفو') ||
      lowerText.includes('هانوي') ||
      lowerText.includes('كوالالمبور') ||
      lowerText.includes('باكو')
     ) {
    return MapPin;
  }
  
  // People and guests
  if (lowerText.includes('شخصين') || 
      lowerText.includes('أشخاص') || 
      lowerText.includes('person') || 
      lowerText.includes('people')
     ) {
    return Users;
  }

  // Food and dining
  if (lowerText.includes('عشاء') || 
      lowerText.includes('غداء') || 
      lowerText.includes('dinner') || 
      lowerText.includes('lunch')
     ) {
    return Utensils;
  }

  // International or global
  if (lowerText.includes('دولي') || lowerText.includes('international')) {
    return Globe;
  }
  
  // Default fallback
  return Check;
};
