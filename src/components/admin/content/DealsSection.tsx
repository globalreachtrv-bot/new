
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DealCard } from "./types";

interface DealsSectionProps {
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
}

export const DealsSection = ({ deals, onUpdateDeal }: DealsSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6 font-tajawal">
        {isEnglish ? "Deal Of Month" : "عرض الشهر"}
      </h2>
      <div className="space-y-8">
        {deals.map((deal, index) => (
          <Card key={index} className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <img 
                  src={deal.image} 
                  alt={deal.title} 
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Title" : "العنوان"}
                  </Label>
                  <Input
                    value={deal.title}
                    onChange={(e) => onUpdateDeal(index, 'title', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Description" : "الوصف"}
                  </Label>
                  <Input
                    value={deal.description}
                    onChange={(e) => onUpdateDeal(index, 'description', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Price" : "السعر"}
                  </Label>
                  <Input
                    value={deal.price}
                    onChange={(e) => onUpdateDeal(index, 'price', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Link" : "الرابط"}
                  </Label>
                  <Input
                    value={deal.link}
                    onChange={(e) => onUpdateDeal(index, 'link', e.target.value)}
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
            toast.success(isEnglish ? "Deals updated successfully" : "تم تحديث العروض بنجاح");
          }}
        >
          {isEnglish ? "Update Deals" : "تحديث العروض"}
        </Button>
      </div>
    </Card>
  );
};
