
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { EuropeCard } from "./types";

interface EuropeSectionProps {
  packages: EuropeCard[];
  onUpdatePackage: (index: number, field: keyof EuropeCard, value: string) => void;
}

export const EuropeSection = ({ packages, onUpdatePackage }: EuropeSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6 font-tajawal">
        {isEnglish ? "Europe Packages" : "باقات أوروبا"}
      </h2>
      <div className="space-y-8">
        {packages.map((pkg, index) => (
          <Card key={index} className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Title" : "العنوان"}
                  </Label>
                  <Input
                    value={pkg.title}
                    onChange={(e) => onUpdatePackage(index, 'title', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Description" : "الوصف"}
                  </Label>
                  <Input
                    value={pkg.description}
                    onChange={(e) => onUpdatePackage(index, 'description', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Price" : "السعر"}
                  </Label>
                  <Input
                    value={pkg.price}
                    onChange={(e) => onUpdatePackage(index, 'price', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-tajawal">
                    {isEnglish ? "Link" : "الرابط"}
                  </Label>
                  <Input
                    value={pkg.link}
                    onChange={(e) => onUpdatePackage(index, 'link', e.target.value)}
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
                ? "Europe packages updated successfully" 
                : "تم تحديث باقات أوروبا بنجاح"
            );
          }}
        >
          {isEnglish ? "Update Europe Packages" : "تحديث باقات أوروبا"}
        </Button>
      </div>
    </Card>
  );
};
