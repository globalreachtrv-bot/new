
import React from "react";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Check } from "lucide-react";

interface VisaDetailCardProps {
  title: string;
  price: string;
  description?: string;
  duration?: string;
  roomType?: string;
  breakfast?: boolean;
  taxIncluded?: boolean;
  className?: string;
}

export const VisaDetailCard = ({ 
  title, 
  price, 
  description,
  duration = "٧ أيام",
  roomType = "غرفة فاخرة",
  breakfast = true,
  taxIncluded = true,
  className 
}: VisaDetailCardProps) => {
  return (
    <Card className={`overflow-hidden h-full flex flex-col ${className}`}>
      <CardHeader className="bg-primary/5 pb-4">
        <CardTitle className="text-xl font-tajawal text-primary">{title}</CardTitle>
        {description && <CardDescription className="font-tajawal">{description}</CardDescription>}
      </CardHeader>
      <CardContent className="py-4 flex-grow">
        <div className="text-3xl font-bold mb-4 text-primary font-tajawal">
          {price} <span className="text-sm font-normal">ريال</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-600 font-tajawal">{duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-600 font-tajawal">{roomType}</span>
          </div>
          {breakfast && (
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600 font-tajawal">إفطار مجاني</span>
            </div>
          )}
          {taxIncluded && (
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600 font-tajawal">شامل الضريبة</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="pt-2 border-t">
        <Badge variant="outline" className="w-full justify-center py-1.5 font-tajawal">
          عرض التفاصيل
        </Badge>
      </CardFooter>
    </Card>
  );
};
