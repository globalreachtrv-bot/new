
import { Card } from "@/components/ui/card";
import { DealImageUpload } from "./DealImageUpload";
import { DealForm } from "./DealForm";
import { DealCard as DealCardType } from "../types";

interface DealCardProps {
  deal: DealCardType;
  index: number;
  uploadingIndex: number | null;
  onUpdateDeal: (index: number, field: keyof DealCardType, value: string) => void;
  setUploadingIndex: (index: number | null) => void;
}

export const DealCardComponent = ({
  deal,
  index,
  uploadingIndex,
  onUpdateDeal,
  setUploadingIndex,
}: DealCardProps) => {
  return (
    <Card className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <DealImageUpload
            index={index}
            image={deal.image}
            title={deal.title}
            uploadingIndex={uploadingIndex}
            onImageUpdate={(index, value) => onUpdateDeal(index, 'image', value)}
            setUploadingIndex={setUploadingIndex}
          />
        </div>
        <DealForm
          deal={deal}
          index={index}
          onUpdateDeal={onUpdateDeal}
        />
      </div>
    </Card>
  );
};
