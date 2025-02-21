
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { DealCard } from "../types";

interface DealFormProps {
  deal: DealCard;
  index: number;
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
}

export const DealForm = ({ deal, index, onUpdateDeal }: DealFormProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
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
  );
};
