
import { supabase } from "@/integrations/supabase/client";
import { DealCard } from "@/components/admin/content/types";
import { Json } from "@/integrations/supabase/types";

const validateDealCard = (data: unknown): data is DealCard => {
  if (typeof data !== 'object' || data === null) return false;
  const deal = data as Record<string, unknown>;
  
  return (
    typeof deal.title === 'string' &&
    typeof deal.price === 'string' &&
    typeof deal.description === 'string' &&
    typeof deal.image === 'string' &&
    typeof deal.link === 'string'
  );
};

const validateDealsArray = (data: unknown): data is DealCard[] => {
  return Array.isArray(data) && data.every(validateDealCard);
};

export const getHotDealsContent = (isEnglish: boolean) => {
  return {
    title: isEnglish ? "Deal Of Month" : "عرض الشهر",
    packages: [
      {
        title: isEnglish ? "Egypt Nights" : "ليالي مصر",
        price: isEnglish ? "Starting from 1,500 SAR" : "تبدأ من 1500 ريال",
        description: isEnglish ? "5 days in Cairo & Sharm El Sheikh hotels" : "5 أيام في فنادق القاهرة - شرم الشيخ",
        image: "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
        link: "/cairo-hotels"
      },
      {
        title: isEnglish ? "Paris Romance" : "رومانسية باريس",
        price: isEnglish ? "Starting from 2,800 SAR" : "تبدأ من 2800 ريال",
        description: isEnglish ? "7 days in the city of love" : "7 أيام في مدينة الحب",
        image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
        link: "/paris-offer"
      },
      {
        title: isEnglish ? "Moscow Beauty" : "جمال موسكو",
        price: isEnglish ? "Starting from 1,800 SAR" : "تبدأ من 1800 ريال",
        description: isEnglish ? "8 days exploring Moscow landmarks" : "8 أيام في استكشاف معالم موسكو",
        image: "/lovable-uploads/c357a4aa-a8bf-4f89-8acd-85fb50675b29.png",
        link: "/moscow-offers"
      },
      {
        title: isEnglish ? "London Joy" : "متعة لندن",
        price: isEnglish ? "Starting from 3,560 SAR" : "تبدأ من 3560 ريال",
        description: isEnglish ? "7 days in the city of fog" : "7 أيام في مدينة الضباب",
        image: "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
        link: "/london-tour"
      }
    ] as DealCard[]
  };
};
