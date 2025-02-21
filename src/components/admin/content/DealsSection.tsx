
import { useContext, useEffect } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DealCard } from "./types";
import { Loader2, Save } from "lucide-react";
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

  const handleSaveChanges = async () => {
    setIsSaving(true);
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

      toast.success(isEnglish ? "Deals updated successfully" : "تم تحديث العروض بنجاح");
    } catch (error) {
      console.error('Error saving deals:', error);
      toast.error(isEnglish ? "Failed to save deals" : "فشل في حفظ العروض");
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
          className="font-tajawal"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          {isEnglish ? "Save Changes" : "حفظ التغييرات"}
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
