import { 
  CalendarDays, 
  Utensils, 
  MapPin, 
  Plane, 
  Car, 
  Hotel, 
  Check, 
  CreditCard,
  Building,
  Users
} from "lucide-react";

// Function to get appropriate icon based on the description text
export const getIconForDescription = (text: string) => {
  // Convert text to lowercase for easier matching
  const lowerText = text.toLowerCase();
  
  // Match text patterns to appropriate icons
  if (lowerText.includes("أيام") || lowerText.includes("days") || lowerText.includes("ليالي") || lowerText.includes("nights")) {
    return CalendarDays;
  }
  
  if (lowerText.includes("فطور") || lowerText.includes("breakfast") || lowerText.includes("وجبة") || lowerText.includes("meal")) {
    return Utensils;
  }
  
  if (lowerText.includes("جولات") || lowerText.includes("tours") || lowerText.includes("سياحية") || lowerText.includes("tourism")) {
    return MapPin;
  }
  
  if (lowerText.includes("طيران") || lowerText.includes("flight") || lowerText.includes("رحلات") || lowerText.includes("داخلية")) {
    return Plane;
  }
  
  if (lowerText.includes("سيارة") || lowerText.includes("car") || lowerText.includes("المواصلات") || lowerText.includes("transport")) {
    return Car;
  }
  
  if (lowerText.includes("فندق") || lowerText.includes("hotel") || lowerText.includes("منتجع") || lowerText.includes("resort")) {
    return Hotel;
  }
  
  if (lowerText.includes("شامل") || lowerText.includes("included") || lowerText.includes("inclusive") || lowerText.includes("includes")) {
    return Check;
  }
  
  if (lowerText.includes("ضريبة") || lowerText.includes("tax") || lowerText.includes("تأمين") || lowerText.includes("insurance")) {
    return CreditCard;
  }
  
  if (lowerText.includes("مدينة") || lowerText.includes("city") || lowerText.includes("قرية") || lowerText.includes("village")) {
    return Building;
  }
  
  if (lowerText.includes("شخص") || lowerText.includes("person") || lowerText.includes("غرفة") || lowerText.includes("room")) {
    return Users;
  }
  
  // Default icon
  return Check;
};

// Helper function to ensure image paths are correctly formatted
export const formatImagePath = (path: string): string => {
  if (!path) return '/placeholder.svg';
  
  // If path is already a full URL or starts with a slash, return as is
  if (path.startsWith('http') || path.startsWith('/')) {
    return path;
  }
  
  // Otherwise, ensure it has a leading slash
  return `/${path}`;
};
