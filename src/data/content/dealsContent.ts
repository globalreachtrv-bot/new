
import { supabase } from "@/integrations/supabase/client";
import { DealCard } from "@/components/admin/content/types";

export const getHotDealsContent = async (isEnglish: boolean) => {
  try {
    const { data, error } = await supabase
      .from('website_content')
      .select('content')
      .eq('section', 'deals')
      .maybeSingle();

    if (error) {
      console.error('Error fetching deals:', error);
      return getFallbackDealsContent(isEnglish);
    }

    if (data?.content) {
      return {
        title: isEnglish ? "Deal Of Month" : "عرض الشهر",
        packages: (data.content as unknown) as DealCard[]
      };
    }

    return getFallbackDealsContent(isEnglish);
  } catch (error) {
    console.error('Error fetching deals:', error);
    return getFallbackDealsContent(isEnglish);
  }
};

const getFallbackDealsContent = (isEnglish: boolean) => ({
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
      image: "https://images.unsplash.com/photo-1431274172761-fca41d930114",
      link: "/paris-offer"
    },
    {
      title: isEnglish ? "Moscow Beauty" : "جمال موسكو",
      price: isEnglish ? "Starting from 1,800 SAR" : "تبدأ من 1800 ريال",
      description: isEnglish ? "8 days exploring Moscow landmarks" : "8 أيام في استكشاف معالم موسكو",
      image: "https://images.unsplash.com/photo-1513326738677-b964603b136d",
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
});
