
import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DealCard } from "./types";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";
import { DealCardComponent } from "./deals/DealCard";
import { Loader2, Save } from "lucide-react";

interface DealsSectionProps {
  isEnglish: boolean;
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
}

export const DealsSection = ({ deals, onUpdateDeal, isEnglish }: DealsSectionProps) => {
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadDeals();
  }, []);

  const loadDeals = async () => {
    try {
      const { data, error } = await supabase
        .from('website_content')
        .select('content')
        .eq('section', 'deals')
        .maybeSingle();

      if (error) throw error;

      if (data?.content) {
        const dealsData = (data.content as unknown) as DealCard[];
        dealsData.forEach((deal, index) => {
          Object.entries(deal).forEach(([key, value]) => {
            if (typeof value === 'string') {
              onUpdateDeal(index, key as keyof DealCard, value);
            }
          });
        });
      }
    } catch (error) {
      console.error('Error loading deals:', error);
      toast.error(isEnglish ? "Failed to load deals" : "فشل في تحميل العروض");
    }
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      const dealsData = deals.map(deal => ({
        title: deal.title,
        price: deal.price,
        description: deal.description,
        image: deal.image,
        link: deal.link
      }));

      const { error: updateError } = await supabase
        .from('website_content')
        .upsert({ 
          section: 'deals',
          content: dealsData as unknown as Json,
          last_updated: new Date().toISOString()
        });

      if (updateError) throw updateError;

      const { error: logError } = await supabase
        .from('content_updates')
        .insert({
          section: 'deals',
          changes: dealsData as unknown as Json,
          updated_by: 'admin'
        });

      if (logError) throw logError;

      toast.success(isEnglish ? "Changes saved successfully" : "تم حفظ التغييرات بنجاح");
    } catch (error) {
      console.error('Error saving deals:', error);
      toast.error(isEnglish ? "Failed to save changes" : "فشل في حفظ التغييرات");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-tajawal">
          {isEnglish ? "Deal Of Month" : "عرض الشهر"}
        </h2>
        <Button 
          onClick={handleSaveChanges}
          disabled={isSaving}
          size="lg"
          className="font-tajawal"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin ml-2" />
          ) : (
            <Save className="w-4 h-4 ml-2" />
          )}
          {isEnglish ? "Update Changes" : "تحديث التغييرات"}
        </Button>
      </div>
      <div className="space-y-8">
        {deals.map((deal, index) => (
          <DealCardComponent
            key={index}
            deal={deal}
            index={index}
            uploadingIndex={uploadingIndex}
            onUpdateDeal={onUpdateDeal}
            setUploadingIndex={setUploadingIndex}
          />
        ))}
      </div>
    </Card>
  );
};
