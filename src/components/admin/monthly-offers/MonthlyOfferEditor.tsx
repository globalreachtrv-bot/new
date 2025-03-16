
import { Card } from "@/components/ui/card";
import { BilingualInput } from "@/components/admin/content/BilingualInput";

type DealPackage = {
  title: {
    en: string;
    ar: string;
  };
  price: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  image: string;
  link: string;
};

interface MonthlyOfferEditorProps {
  deals: DealPackage[];
  updateDealTitle: (index: number, language: 'en' | 'ar', value: string) => void;
  updateDealPrice: (index: number, language: 'en' | 'ar', value: string) => void;
  updateDealDescription: (index: number, language: 'en' | 'ar', value: string) => void;
  updateDealImage: (index: number, value: string) => void;
  updateDealLink: (index: number, value: string) => void;
  isEnglish: boolean;
}

export const MonthlyOfferEditor = ({
  deals,
  updateDealTitle,
  updateDealPrice,
  updateDealDescription,
  updateDealImage,
  updateDealLink,
  isEnglish
}: MonthlyOfferEditorProps) => {
  return (
    <div className="space-y-6">
      {deals?.map((deal, index) => (
        <Card key={index} className="p-4 border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 font-tajawal">
            {isEnglish ? `Deal ${index + 1}` : `العرض ${index + 1}`}
          </h3>
          
          <div className="space-y-4">
            <BilingualInput 
              label={isEnglish ? "Title" : "العنوان"}
              valueEn={deal.title?.en || ""}
              valueAr={deal.title?.ar || ""}
              onChange={(language, value) => updateDealTitle(index, language, value)}
              isEnglish={isEnglish}
            />
            
            <BilingualInput 
              label={isEnglish ? "Price" : "السعر"}
              valueEn={deal.price?.en || ""}
              valueAr={deal.price?.ar || ""}
              onChange={(language, value) => updateDealPrice(index, language, value)}
              isEnglish={isEnglish}
            />
            
            <BilingualInput 
              label={isEnglish ? "Description" : "الوصف"}
              valueEn={deal.description?.en || ""}
              valueAr={deal.description?.ar || ""}
              onChange={(language, value) => updateDealDescription(index, language, value)}
              isTextarea
              isEnglish={isEnglish}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 font-tajawal">
                  {isEnglish ? "Image URL" : "رابط الصورة"}
                </label>
                <input
                  type="text"
                  value={deal.image || ""}
                  onChange={(e) => updateDealImage(index, e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 font-tajawal">
                  {isEnglish ? "Link" : "الرابط"}
                </label>
                <input
                  type="text"
                  value={deal.link || ""}
                  onChange={(e) => updateDealLink(index, e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
