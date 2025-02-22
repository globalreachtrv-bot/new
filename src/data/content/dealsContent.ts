
import { supabase } from "@/integrations/supabase/client";
import { DealCard } from "@/components/admin/content/types";
import { Json } from "@/integrations/supabase/types";

const isDealCard = (json: Json): json is DealCard => {
  if (typeof json !== 'object' || json === null) return false;
  
  return (
    typeof (json as DealCard).title === 'string' &&
    typeof (json as DealCard).price === 'string' &&
    typeof (json as DealCard).description === 'string' &&
    typeof (json as DealCard).image === 'string' &&
    typeof (json as DealCard).link === 'string'
  );
};

const isDealsArray = (json: Json): json is DealCard[] => {
  if (!Array.isArray(json)) return false;
  return json.every(item => isDealCard(item));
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
    ]
  };
};
