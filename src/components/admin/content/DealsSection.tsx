
import { useContext, useEffect } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { DealCard } from "./types";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";
import { DealCardComponent } from "./deals/DealCard";

interface DealsSectionProps {
  deals: DealCard[];
  onUpdateDeal: (index: number, field: keyof DealCard, value: string) => void;
}

export const DealsSection = ({ deals, onUpdateDeal }: DealsSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);

  useEffect(() => {
    loadDeals();
  }, []);

  const loadDeals = async () => {
    try {
      const { data, error } = await supabase
        .from('website_content')
        .select('content')
        .eq('section', 'deals')
        .single();

      if (error) throw error;

      if (data?.content) {
        const dealsData = data.content as unknown as DealCard[];
        dealsData.forEach((deal, index) => {
          Object.keys(deal).forEach((key) => {
            onUpdateDeal(index, key as keyof DealCard, deal[key as keyof DealCard]);
          });
        });
      }
    } catch (error) {
      console.error('Error loading deals:', error);
      toast.error(isEnglish ? "Failed to load deals" : "فشل في تحميل العروض");
    }
  };

  const handleAutoSave = async () => {
    try {
      const dealsJson = deals as unknown as Json;
      
      const { error } = await supabase
        .from('website_content')
        .update({ 
          content: dealsJson,
          last_updated: new Date().toISOString()
        })
        .eq('section', 'deals');

      if (error) throw error;

      await supabase
        .from('content_updates')
        .insert({
          section: 'deals',
          changes: dealsJson,
          updated_by: 'admin'
        });

      toast.success(isEnglish ? "Changes saved automatically" : "تم حفظ التغييرات تلقائياً", {
        duration: 2000,
      });
    } catch (error) {
      console.error('Error saving deals:', error);
      toast.error(isEnglish ? "Failed to save changes" : "فشل في حفظ التغييرات");
    }
  };

  // Add debounced auto-save effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      handleAutoSave();
    }, 1000); // Wait 1 second after the last change before saving

    return () => clearTimeout(timeoutId);
  }, [deals]);

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-tajawal">
          {isEnglish ? "Deal Of Month" : "عرض الشهر"}
        </h2>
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
