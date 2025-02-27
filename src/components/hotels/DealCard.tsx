
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, Hotel, Users, Car, MapPin, Map } from "lucide-react";

interface DealCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  index: number;
  onClick: () => void;
}

export const DealCard = ({ 
  title, 
  description, 
  price, 
  image, 
  index, 
  onClick 
}: DealCardProps) => {
  // تحويل الوصف إلى مصفوفة من الأسطر
  const descriptionLines = description.split('\n');
  
  // التحقق مما إذا كانت هذه هي باقة البوسنة والهرسك، اسطنبول، أذربيجان، شمال تركيا، جورجيا، البانيا، أرمينيا أو صربيا
  const isBosniaPackage = title.includes("Bosnia") || title.includes("البوسنة");
  const isIstanbulPackage = title.includes("Istanbul") || title.includes("اسطنبول");
  const isAzerbaijanPackage = title.includes("Azerbaijan") || title.includes("اذربيجان");
  const isNorthernTurkeyPackage = title.includes("Northern Turkey") || title.includes("شمال تركيا");
  const isGeorgiaPackage = title.includes("Georgia") || title.includes("جورجيا");
  const isAlbaniaPackage = title.includes("Albania") || title.includes("البانيا");
  const isArmeniaPackage = title.includes("Armenia") || title.includes("ارمينيا");
  const isSerbiaPackage = title.includes("Serbia") || title.includes("صربيا");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
        <div className="h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardHeader className="p-4">
          <CardTitle className="font-tajawal text-xl font-bold text-primary">{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          {isBosniaPackage ? (
            <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span>{descriptionLines[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <span>{descriptionLines[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>{descriptionLines[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>{descriptionLines[3]}</span>
              </div>
            </div>
          ) : isIstanbulPackage ? (
            <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{descriptionLines[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <span>{descriptionLines[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>{descriptionLines[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>{descriptionLines[3]}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span>{descriptionLines[4]}</span>
              </div>
            </div>
          ) : isAzerbaijanPackage ? (
            <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{descriptionLines[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <span>{descriptionLines[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>{descriptionLines[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>{descriptionLines[3]}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span>{descriptionLines[4]}</span>
              </div>
            </div>
          ) : isNorthernTurkeyPackage ? (
            <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{descriptionLines[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span>{descriptionLines[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <span>{descriptionLines[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>{descriptionLines[3]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>{descriptionLines[4]}</span>
              </div>
            </div>
          ) : isGeorgiaPackage ? (
            <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{descriptionLines[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span>{descriptionLines[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <span>{descriptionLines[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>{descriptionLines[3]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>{descriptionLines[4]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Map className="h-5 w-5 text-primary" />
                <span>{descriptionLines[5]}</span>
              </div>
            </div>
          ) : isAlbaniaPackage ? (
            <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{descriptionLines[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span>{descriptionLines[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <span>{descriptionLines[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>{descriptionLines[3]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>{descriptionLines[4]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Map className="h-5 w-5 text-primary" />
                <span>{descriptionLines[5]}</span>
              </div>
            </div>
          ) : isArmeniaPackage ? (
            <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{descriptionLines[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span>{descriptionLines[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <span>{descriptionLines[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>{descriptionLines[3]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Map className="h-5 w-5 text-primary" />
                <span>{descriptionLines[4]}</span>
              </div>
            </div>
          ) : isSerbiaPackage ? (
            <div className="text-gray-600 font-tajawal mb-4 text-base leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{descriptionLines[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span>{descriptionLines[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <span>{descriptionLines[2]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>{descriptionLines[3]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Map className="h-5 w-5 text-primary" />
                <span>{descriptionLines[4]}</span>
              </div>
            </div>
          ) : (
            <p className="text-gray-600 font-tajawal mb-4 whitespace-pre-line text-base leading-relaxed">
              {description}
            </p>
          )}
          <p className="text-accent font-tajawal font-bold text-lg bg-accent/5 p-2 rounded-lg inline-block">
            {price}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};
