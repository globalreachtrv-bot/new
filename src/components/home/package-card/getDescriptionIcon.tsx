
import { ReactNode } from "react";
import { 
  Hotel, 
  Star, 
  Plane, 
  Coffee, 
  Car, 
  Calendar, 
  MapPin, 
  UserRound, 
  Compass,
  Building,
  Utensils,
  Clock,
  Tag
} from "lucide-react";

export const getDescriptionIcon = (text: string): ReactNode => {
  const iconColor = "#33C3F0";
  
  if (text.toLowerCase().includes("days") || text.toLowerCase().includes("ايام")) {
    return <Calendar className="h-4 w-4" style={{ color: "#ea384c" }} />;
  } 
  if (text.toLowerCase().includes("hotel") || text.toLowerCase().includes("فنادق") || text.toLowerCase().includes("فندق")) {
    return <Hotel className="h-4 w-4" style={{ color: "#7b68ee" }} />;
  } 
  if (text.toLowerCase().includes("hilton") || text.toLowerCase().includes("هلتون")) {
    return <Hotel className="h-4 w-4" style={{ color: "#7b68ee" }} />;
  }
  if (text.toLowerCase().includes("caucasus") || text.toLowerCase().includes("قفقاز") || text.toLowerCase().includes("palace") || text.toLowerCase().includes("بلاس")) {
    return <Hotel className="h-4 w-4" style={{ color: "#7b68ee" }} />;
  }
  if (text.toLowerCase().includes("star") || text.toLowerCase().includes("نجوم")) {
    return <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />;
  } 
  if (text.toLowerCase().includes("breakfast") || text.toLowerCase().includes("إفطار") || text.toLowerCase().includes("افطار") || text.toLowerCase().includes("شامل الافطار")) {
    return <Utensils className="h-4 w-4" style={{ color: "#c49c68" }} />;
  } 
  if (text.toLowerCase().includes("airport") || text.toLowerCase().includes("transfer") || text.toLowerCase().includes("استقبال") || text.toLowerCase().includes("توصيل")) {
    return <Plane className="h-4 w-4" style={{ color: "#33C3F0" }} />;
  } 
  if (text.toLowerCase().includes("car") || text.toLowerCase().includes("سيارة") || text.toLowerCase().includes("سياره") || text.toLowerCase().includes("خدمة") || text.toLowerCase().includes("driver") || text.toLowerCase().includes("سائق")) {
    return <Car className="h-4 w-4" style={{ color: "#4ade80" }} />;
  } 
  if (text.toLowerCase().includes("tour") || text.toLowerCase().includes("جولات") || text.toLowerCase().includes("السياحية")) {
    return <Compass className="h-4 w-4" style={{ color: "#33C3F0" }} />;
  } 
  if (text.toLowerCase().includes("guide") || text.toLowerCase().includes("مرشد")) {
    return <UserRound className="h-4 w-4" style={{ color: "#33C3F0" }} />;
  } 
  if (text.toLowerCase().includes("tax") || text.toLowerCase().includes("ضريبة")) {
    return <Tag className="h-4 w-4" style={{ color: "#33C3F0" }} />;
  } 
  if (text.toLowerCase().includes("flight") || text.toLowerCase().includes("طيران") || text.toLowerCase().includes("تذاكر")) {
    return <Plane className="h-4 w-4" style={{ color: "#33C3F0" }} />;
  } 
  if (text.toLowerCase().includes("resort") || text.toLowerCase().includes("منتجع")) {
    return <Building className="h-4 w-4" style={{ color: "#7b68ee" }} />;
  }
  
  // Default icon if no specific match
  return <Compass className="h-4 w-4" style={{ color: "#33C3F0" }} />;
};
