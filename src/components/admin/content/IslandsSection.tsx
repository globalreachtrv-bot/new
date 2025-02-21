
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { IslandCard } from "./types";

interface IslandsSectionProps {
  islands: IslandCard[];
  onUpdateIsland: (index: number, field: keyof IslandCard, value: string) => void;
}

export const IslandsSection = ({ islands, onUpdateIsland }: IslandsSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6 font-tajawal">
        {isEnglish ? "Island Paradise Packages" : "باقات جنة الجزر"}
      </h2>
      <div className="space-y-8">
        {islands.map((island, index) => (
          <Card key={index} className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <img 
                  src={island.image} 
                  alt={island.title} 
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Title" : "العنوان"}
                  </Label>
                  <Input
                    value={island.title}
                    onChange={(e) => onUpdateIsland(index, 'title', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Description" : "الوصف"}
                  </Label>
                  <Input
                    value={island.description}
                    onChange={(e) => onUpdateIsland(index, 'description', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Price" : "السعر"}
                  </Label>
                  <Input
                    value={island.price}
                    onChange={(e) => onUpdateIsland(index, 'price', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Link" : "الرابط"}
                  </Label>
                  <Input
                    value={island.link}
                    onChange={(e) => onUpdateIsland(index, 'link', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </Card>
        ))}
        
        <Button 
          className="w-full md:w-auto font-tajawal"
          onClick={() => {
            toast.success(
              isEnglish 
                ? "Island packages updated successfully" 
                : "تم تحديث باقات جنة الجزر بنجاح"
            );
          }}
        >
          {isEnglish ? "Update Island Packages" : "تحديث باقات جنة الجزر"}
        </Button>
      </div>
    </Card>
  );
};
